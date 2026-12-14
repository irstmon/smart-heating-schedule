import { mdiAccount, mdiHome, mdiHomeGroup, mdiThermometer, mdiWalk } from "@mdi/js";
import { css, html, LitElement, nothing, type PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";

import { saveRoom, setRoomPresence } from "../api";
import "../components/dialog";
import "../components/segment-control";
import "./entity-picker-dialog";
import { formatDuration } from "../format";
import { entityName, fireEvent, safeCustomElement, showToast } from "../ha";
import type { Localize } from "../localize";
import { sharedStyles } from "../styles";
import type { HomeAssistant, ManualChange, Room, RoomPresence, RoomSettings } from "../types";

/** Entity domains that can decide home or away, as in the integration's options. */
const PRESENCE_DOMAINS = ["zone", "person", "group", "device_tracker", "binary_sensor", "input_boolean"];

/** Durations offered for "For a set time", in minutes. */
const MANUAL_DURATIONS = [30, 60, 90, 120, 180, 240, 360, 480, 720];

const MANUAL_CHANGES: ManualChange[] = ["next_block", "timer", "hold"];

type Picking = "presence_entity" | "temperature_sensor";
type Pending = Partial<RoomSettings & { presence: RoomPresence }>;

/**
 * A room's settings: its presence, what a manual change does and which
 * sensor gives the room temperature. Every change is saved right away.
 * Presence can be changed by every user, the rest only by administrators.
 */
@safeCustomElement("shs-room-settings-dialog")
export class RoomSettingsDialog extends LitElement {
  @property({ attribute: false }) hass!: HomeAssistant;
  @property({ type: Boolean }) open = false;
  @property({ attribute: false }) room!: Room;
  /** The house's presence entity, used while the room has none of its own. */
  @property() housePresenceEntity = "";
  @property({ type: Boolean }) readOnly = false;
  @property({ attribute: false }) localize!: Localize;

  /** Settings saved but not yet confirmed by the server. */
  @state() private _optimistic: Pending = {};
  @state() private _picking: Picking | null = null;

  protected willUpdate(changed: PropertyValues) {
    if (changed.has("room")) this._optimistic = {};
    if (changed.has("open") && !this.open) this._picking = null;
  }

  private get _room(): Room {
    return { ...this.room, ...this._optimistic };
  }

  private async _call(update: Pending, promise: () => Promise<unknown>) {
    this._optimistic = { ...this._optimistic, ...update };
    try {
      await promise();
    } catch (err: any) {
      this._optimistic = {};
      showToast(this, this.localize("error.save", { error: err?.message ?? String(err) }));
    }
  }

  private _save(settings: Partial<RoomSettings>) {
    return this._call(settings, () => saveRoom(this.hass, this.room.entity_id, settings));
  }

  private _setPresence(presence: RoomPresence) {
    return this._call({ presence }, () => setRoomPresence(this.hass, this.room.entity_id, presence));
  }

  private _picked(entityId: string) {
    const key = this._picking!;
    this._picking = null;
    this._save({ [key]: entityId } as Partial<RoomSettings>);
  }

  protected render() {
    const room = this._room;
    const picking = this._picking;
    const language = this.hass.locale.language;
    // The picker replaces this dialog while it is open, so Escape only closes one.
    return html`
      <shs-dialog
        .open=${this.open && !picking}
        .heading=${this.localize("settings.title")}
        @closed=${() => fireEvent(this, "closed")}
      >
        <section>
          <h3>${this.localize("settings.presence")}</h3>
          <shs-segment-control
            small
            .label=${this.localize("settings.presence")}
            .value=${room.presence}
            .options=${[
              { value: "house", label: this.localize("settings.house"), icon: mdiHomeGroup },
              { value: "home", label: this.localize("presence.home"), icon: mdiHome },
              { value: "away", label: this.localize("presence.away"), icon: mdiWalk },
            ]}
            @value-changed=${(ev: CustomEvent) => this._setPresence(ev.detail.value)}
          ></shs-segment-control>
          <p class="secondary">${this.localize("settings.presence_text")}</p>
          ${this._renderEntityRow(
            "presence_entity",
            this.localize("settings.presence_entity"),
            room.presence_entity
              ? entityName(this.hass, room.presence_entity)
              : this.localize("settings.presence_entity_house", {
                  name: entityName(this.hass, this.housePresenceEntity),
                }),
            this.localize("settings.presence_entity_text"),
          )}
        </section>

        <section>
          <h3>${this.localize("settings.manual")}</h3>
          <p class="secondary">${this.localize("settings.manual_text")}</p>
          <div class="options" role="radiogroup" aria-label=${this.localize("settings.manual")}>
            ${MANUAL_CHANGES.map(
              (mode) => html`<label class="option">
                <input
                  type="radio"
                  name="manual"
                  .checked=${room.manual_change === mode}
                  ?disabled=${this.readOnly}
                  @change=${() => this._save({ manual_change: mode })}
                />
                <span>${this.localize(`settings.manual_${mode}`)}</span>
              </label>`,
            )}
          </div>
          ${room.manual_change === "timer"
            ? html`<label class="duration">
                <span>${this.localize("settings.duration")}</span>
                <select
                  ?disabled=${this.readOnly}
                  @change=${(ev: Event) =>
                    this._save({ manual_duration: Number((ev.target as HTMLSelectElement).value) })}
                >
                  ${[...new Set([...MANUAL_DURATIONS, room.manual_duration])]
                    .sort((a, b) => a - b)
                    .map(
                      (minutes) =>
                        html`<option .value=${String(minutes)} ?selected=${minutes === room.manual_duration}>
                          ${formatDuration(minutes, language)}
                        </option>`,
                    )}
                </select>
              </label>`
            : nothing}
        </section>

        <section>
          <h3>${this.localize("settings.sensor")}</h3>
          ${this._renderEntityRow(
            "temperature_sensor",
            this.localize("settings.sensor_source"),
            room.temperature_sensor
              ? entityName(this.hass, room.temperature_sensor)
              : this.localize("settings.sensor_thermostat"),
            this.localize("settings.sensor_text"),
          )}
        </section>

        ${this.readOnly ? html`<p class="secondary">${this.localize("read_only")}</p>` : nothing}
        <button slot="actions" class="text-button" @click=${() => fireEvent(this, "closed")}>
          ${this.localize("common.close")}
        </button>
      </shs-dialog>

      <shs-entity-picker-dialog
        .hass=${this.hass}
        .open=${this.open && picking !== null}
        .heading=${this.localize(
          picking === "temperature_sensor" ? "settings.choose_sensor" : "settings.choose_presence",
        )}
        .emptyText=${this.localize(
          picking === "temperature_sensor" ? "settings.no_sensors" : "settings.no_presence",
        )}
        .icon=${picking === "temperature_sensor" ? mdiThermometer : mdiAccount}
        .entityIds=${picking ? this._candidates(picking) : []}
        .localize=${this.localize}
        @closed=${() => (this._picking = null)}
        @picked=${(ev: CustomEvent) => this._picked(ev.detail.entityIds[0])}
      ></shs-entity-picker-dialog>
    `;
  }

  private _candidates(picking: Picking): string[] {
    const ids = Object.keys(this.hass.states);
    if (picking === "temperature_sensor") {
      return ids.filter(
        (id) => id.startsWith("sensor.") && this.hass.states[id].attributes.device_class === "temperature",
      );
    }
    return ids.filter((id) => PRESENCE_DOMAINS.includes(id.split(".")[0]));
  }

  private _renderEntityRow(key: Picking, label: string, value: string, help: string) {
    const isSet = Boolean(this._room[key]);
    return html`<div class="entity-row">
        <div class="entity-text">
          <span class="label">${label}</span>
          <span class="value">${value}</span>
        </div>
        ${this.readOnly
          ? nothing
          : html`${isSet
                ? html`<button
                    class="text-button"
                    @click=${() => this._save({ [key]: null } as Partial<RoomSettings>)}
                  >
                    ${this.localize("settings.reset")}
                  </button>`
                : nothing}
              <button class="text-button" @click=${() => (this._picking = key)}>
                ${this.localize("settings.change")}
              </button>`}
      </div>
      <p class="secondary">${help}</p>`;
  }

  static styles = [
    sharedStyles,
    css`
      section {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      section + section {
        border-top: 1px solid var(--divider-color, #e0e0e0);
        margin-top: 16px;
        padding-top: 16px;
      }
      h3 {
        font-size: 16px;
        font-weight: 500;
        margin: 0;
      }
      p {
        font-size: 13px;
        line-height: 1.4;
        margin: 0;
      }
      .options {
        display: flex;
        flex-direction: column;
      }
      .option {
        align-items: center;
        cursor: pointer;
        display: flex;
        gap: 12px;
        padding: 6px 0;
      }
      input[type="radio"] {
        accent-color: var(--primary-color);
        height: 18px;
        margin: 0;
        width: 18px;
      }
      .duration {
        align-items: center;
        display: flex;
        gap: 12px;
        justify-content: space-between;
        padding-inline-start: 30px;
      }
      select {
        background: var(--card-background-color, #fff);
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 8px;
        color: inherit;
        font: inherit;
        padding: 6px 8px;
      }
      .entity-row {
        align-items: center;
        display: flex;
        gap: 4px;
      }
      .entity-text {
        display: flex;
        flex: 1;
        flex-direction: column;
        min-width: 0;
      }
      .label {
        color: var(--secondary-text-color);
        font-size: 13px;
      }
      .value {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    "shs-room-settings-dialog": RoomSettingsDialog;
  }
}
