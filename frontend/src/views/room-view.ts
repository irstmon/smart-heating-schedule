import {
  mdiArrowLeft,
  mdiBeach,
  mdiCalendar,
  mdiCalendarExport,
  mdiCalendarWeek,
  mdiCog,
  mdiDeleteOutline,
  mdiHome,
  mdiPlus,
  mdiWalk,
} from "@mdi/js";
import { css, html, LitElement, nothing, type PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";

import { copyRoom, removeRoom, saveRoom } from "../api";
import "../components/day-card";
import "../components/resume-row";
import "../components/dialog";
import "../components/segment-control";
import "../dialogs/block-dialog";
import "../dialogs/entity-picker-dialog";
import "../dialogs/room-settings-dialog";
import { firstWeekday, uses12h, weekdayName, zonedTime } from "../format";
import { canTurnOff, entityName, navigate, safeCustomElement, showToast } from "../ha";
import type { Localize } from "../localize";
import { allDaysEqual, orderedDays, WEEKDAYS, weekFor, withAllDays, withDay } from "../schedule";
import { manualChangeText, roomStatusText } from "../status";
import { renderSwitch, sharedStyles, toolbarStyles } from "../styles";
import { limitsFor } from "../temperature";
import type { Block, HomeAssistant, PanelState, Profile, Room, WeekSchedule } from "../types";

/** Days copied with the copy button; shared by all rooms and profiles, like Tado. */
let clipboard: Block[] | null = null;

/** The schedule of one room, laid out like Tado's smart schedule screen. */
@safeCustomElement("shs-room-view")
export class RoomView extends LitElement {
  @property({ attribute: false }) hass!: HomeAssistant;
  @property({ attribute: false }) state!: PanelState;
  @property({ attribute: false }) room!: Room;
  @property() prefix = "";
  @property({ type: Boolean }) narrow = false;
  @property({ attribute: false }) localize!: Localize;

  @state() private _profile: Profile = "home";
  @state() private _dailyMode = false;
  @state() private _dailyExpanded = true;
  @state() private _expanded = new Set<string>();
  /** Edits not yet confirmed by the server; a null vacation schedule was removed. */
  @state() private _optimistic: Partial<Record<Profile, WeekSchedule | null>> = {};
  @state() private _canPaste = clipboard !== null;
  @state() private _blockDialog: { day: string; index: number | null } | null = null;
  @state() private _copyOpen = false;
  @state() private _removeOpen = false;
  @state() private _dailyConfirmOpen = false;
  @state() private _vacationRemoveOpen = false;
  @state() private _settingsOpen = false;

  private _initialized = false;

  protected willUpdate(changed: PropertyValues) {
    if (changed.has("room")) {
      // Fresh data from the server replaces optimistic edits.
      this._optimistic = {};
      if (!this._initialized) {
        this._initialized = true;
        // Open on the schedule the room uses now.
        this._profile = this.room.status.profile;
        this._expanded = new Set([this._today]);
        this._dailyMode = allDaysEqual(this._week);
      }
    }
  }

  /** The vacation schedule, or null when the room has none. */
  private get _vacation(): WeekSchedule | null {
    return "vacation" in this._optimistic ? this._optimistic.vacation! : this.room.vacation;
  }

  private get _week(): WeekSchedule {
    if (this._profile === "vacation") return this._vacation ?? this.room.home;
    return this._optimistic[this._profile] ?? weekFor(this.room, this._profile);
  }

  /** The vacation tab of a room without a vacation schedule. */
  private get _noVacation(): boolean {
    return this._profile === "vacation" && this._vacation === null;
  }

  private get _readOnly() {
    return !this.hass.user?.is_admin;
  }

  private get _now() {
    return zonedTime(new Date(), this.hass.config.time_zone);
  }

  private get _today(): string {
    return WEEKDAYS[this._now.weekday];
  }

  private _dayLabel(day: string): string {
    return weekdayName(this.hass.locale.language, WEEKDAYS.indexOf(day as (typeof WEEKDAYS)[number]));
  }

  private async _save(data: {
    enabled?: boolean;
    home?: WeekSchedule;
    away?: WeekSchedule;
    vacation?: WeekSchedule | null;
  }) {
    const profiles = (["home", "away", "vacation"] as Profile[]).filter((profile) => profile in data);
    this._optimistic = { ...this._optimistic, ...Object.fromEntries(profiles.map((p) => [p, data[p]])) };
    try {
      await saveRoom(this.hass, this.room.entity_id, data);
    } catch (err: any) {
      this._optimistic = {};
      showToast(this, this.localize("error.save", { error: err?.message ?? String(err) }));
    }
  }

  private _saveWeek(week: WeekSchedule) {
    return this._save({ [this._profile]: week });
  }

  private _toggle(day: string) {
    const expanded = new Set(this._expanded);
    if (expanded.has(day)) expanded.delete(day);
    else expanded.add(day);
    this._expanded = expanded;
  }

  private _copyDay(blocks: Block[]) {
    clipboard = blocks.map((block) => ({ ...block }));
    this._canPaste = true;
    showToast(this, this.localize("room.copied"));
  }

  private async _copyToRooms(targets: string[]) {
    this._copyOpen = false;
    try {
      await copyRoom(this.hass, this.room.entity_id, targets);
    } catch (err: any) {
      showToast(this, this.localize("error.save", { error: err?.message ?? String(err) }));
    }
  }

  private async _remove() {
    this._removeOpen = false;
    try {
      await removeRoom(this.hass, this.room.entity_id);
      navigate(this.prefix, true);
    } catch (err: any) {
      showToast(this, this.localize("error.save", { error: err?.message ?? String(err) }));
    }
  }

  /**
   * Start the vacation schedule as a copy of the schedule the room uses on
   * vacation days without one: away when vacation takes priority, else home.
   */
  private _createVacation() {
    const source = this.state.vacation.over_away
      ? (this._optimistic.away ?? this.room.away)
      : (this._optimistic.home ?? this.room.home);
    this._expanded = new Set([this._today]);
    this._dailyMode = allDaysEqual(source);
    this._save({ vacation: structuredClone(source) });
  }

  private _removeVacation() {
    this._vacationRemoveOpen = false;
    this._save({ vacation: null });
  }

  private _renderNoVacation() {
    return html`<ha-card class="no-vacation">
      <ha-svg-icon .path=${mdiBeach}></ha-svg-icon>
      <p>
        ${this.localize(this.state.vacation.over_away ? "room.vacation_none_over" : "room.vacation_none")}
      </p>
      ${this._readOnly
        ? nothing
        : html`<button class="filled-button" @click=${this._createVacation}>
            <ha-svg-icon .path=${mdiPlus}></ha-svg-icon>${this.localize("room.vacation_create")}
          </button>`}
    </ha-card>`;
  }

  /** Says when the room does not simply follow the house's presence. */
  private _presenceNote(): string | null {
    const { presence, presence_entity } = this.room;
    if (presence !== "house") return this.localize(`room.presence_${presence}`);
    if (presence_entity && this.state.presence.mode === "auto") {
      return this.localize("room.presence_from", { name: entityName(this.hass, presence_entity) });
    }
    return null;
  }

  protected render() {
    const stateObj = this.hass.states[this.room.entity_id];
    const unit = this.state.unit;
    const limits = limitsFor(stateObj, unit);
    const h12 = uses12h(this.hass);
    const language = this.hass.locale.language;
    const week = this._week;
    const now = this._now;
    const today = this._today;
    const name = entityName(this.hass, this.room.entity_id);
    const status = roomStatusText(this.room, this.localize, {
      unit,
      step: limits.step,
      h12,
      language,
      timeZone: this.hass.config.time_zone,
    });
    const readOnly = this._readOnly;
    const activeProfile = this.room.status.profile;
    const presenceNote = this._presenceNote();
    const dialogBlocks = this._blockDialog ? week.days[this._blockDialog.day] : [];

    return html`
      <div class="toolbar">
        <ha-icon-button
          .path=${mdiArrowLeft}
          .label=${this.localize("room.back")}
          @click=${() => navigate(this.prefix)}
        ></ha-icon-button>
        <div class="title">${name}</div>
        <ha-icon-button
          .path=${mdiCog}
          .label=${this.localize("settings.title")}
          @click=${() => (this._settingsOpen = true)}
        ></ha-icon-button>
        ${readOnly
          ? nothing
          : html`<ha-icon-button
                .path=${mdiCalendarExport}
                .label=${this.localize("room.copy_rooms")}
                @click=${() => (this._copyOpen = true)}
              ></ha-icon-button>
              <ha-icon-button
                .path=${mdiDeleteOutline}
                .label=${this.localize("room.remove")}
                @click=${() => (this._removeOpen = true)}
              ></ha-icon-button>`}
      </div>

      <div class="content">
        <ha-card class="summary">
          <div class="summary-row">
            <div>
              <div class="summary-title">${this.localize("room.enabled")}</div>
              <div class="${status.error ? "error" : "secondary"}">${status.text}</div>
              ${presenceNote ? html`<div class="secondary">${presenceNote}</div>` : nothing}
            </div>
            ${renderSwitch(
              this.room.enabled,
              (enabled) => this._save({ enabled }),
              this.localize("room.enabled"),
              readOnly,
            )}
          </div>
          ${this.room.enabled && this.room.status.overridden
            ? html`<shs-resume-row
                .hass=${this.hass}
                .entityId=${this.room.entity_id}
                .localize=${this.localize}
                .detail=${manualChangeText(this.room, stateObj, this.localize, {
                  unit,
                  step: limits.step,
                  h12,
                  language,
                  timeZone: this.hass.config.time_zone,
                })}
              ></shs-resume-row>`
            : nothing}
        </ha-card>
        ${readOnly ? html`<p class="secondary notice">${this.localize("read_only")}</p>` : nothing}

        <shs-segment-control
          .label=${this.localize("presence.label")}
          .value=${this._profile}
          .options=${[
            { value: "home", label: this.localize("presence.home"), icon: mdiHome },
            { value: "vacation", label: this.localize("presence.vacation"), icon: mdiBeach },
            { value: "away", label: this.localize("presence.away"), icon: mdiWalk },
          ]}
          @value-changed=${(ev: CustomEvent) => {
            this._profile = ev.detail.value;
            this._expanded = new Set([this._today]);
            this._dailyMode = allDaysEqual(this._week);
          }}
        ></shs-segment-control>

        ${this._noVacation
          ? this._renderNoVacation()
          : html`<shs-segment-control
          .label=${this.localize("room.schedule_mode")}
          .value=${this._dailyMode ? "daily" : "weekly"}
          .options=${[
            { value: "daily", label: this.localize("room.every_day"), icon: mdiCalendar },
            { value: "weekly", label: this.localize("room.by_day"), icon: mdiCalendarWeek },
          ]}
          @value-changed=${(ev: CustomEvent) => {
            if (ev.detail.value !== "daily") {
              this._dailyMode = false;
            } else if (!readOnly && !allDaysEqual(week)) {
              // Every day overwrites the other days with today's schedule: ask first.
              this._dailyConfirmOpen = true;
            } else {
              this._dailyMode = true;
              this._dailyExpanded = true;
            }
          }}
        ></shs-segment-control>

        ${this._dailyMode
          ? html`<shs-day-card
              .heading=${this.localize("room.every_day")}
              .blocks=${week.days[today]}
              .unit=${unit}
              .step=${limits.step}
              .language=${language}
              .h12=${h12}
              .expanded=${this._dailyExpanded}
              .readOnly=${readOnly}
              .hideCopyPaste=${true}
              .now=${this._profile === activeProfile ? now.minutes : null}
              .localize=${this.localize}
              @toggle=${() => (this._dailyExpanded = !this._dailyExpanded)}
              @edit-block=${(ev: CustomEvent) => (this._blockDialog = { day: today, index: ev.detail.index })}
              @add-block=${() => (this._blockDialog = { day: today, index: null })}
            ></shs-day-card>`
          : orderedDays(firstWeekday(this.hass)).map((day) => {
              const blocks = week.days[day];
              return html`<shs-day-card
                .heading=${this._dayLabel(day)}
                .blocks=${blocks}
                .unit=${unit}
                .step=${limits.step}
                .language=${language}
                .h12=${h12}
                .expanded=${this._expanded.has(day)}
                .readOnly=${readOnly}
                .canPaste=${this._canPaste}
                .now=${day === today && this._profile === activeProfile ? now.minutes : null}
                .localize=${this.localize}
                @toggle=${() => this._toggle(day)}
                @edit-block=${(ev: CustomEvent) => (this._blockDialog = { day, index: ev.detail.index })}
                @add-block=${() => (this._blockDialog = { day, index: null })}
                @copy-day=${() => this._copyDay(blocks)}
                @paste-day=${() => clipboard && this._saveWeek(withDay(week, day, clipboard))}
              ></shs-day-card>`;
            })}
        ${this._profile === "vacation" && !readOnly
          ? html`<div class="remove-vacation">
              <button class="text-button danger" @click=${() => (this._vacationRemoveOpen = true)}>
                <ha-svg-icon .path=${mdiDeleteOutline}></ha-svg-icon>${this.localize("room.vacation_remove")}
              </button>
            </div>`
          : nothing}`}
      </div>

      <shs-block-dialog
        .open=${this._blockDialog !== null}
        .blocks=${dialogBlocks}
        .index=${this._blockDialog?.index ?? null}
        .unit=${unit}
        .limits=${limits}
        .canTurnOff=${canTurnOff(stateObj)}
        .h12=${h12}
        .language=${language}
        .localize=${this.localize}
        @closed=${() => (this._blockDialog = null)}
        @save=${(ev: CustomEvent) => {
          const day = this._blockDialog!.day;
          this._blockDialog = null;
          this._saveWeek(
            this._dailyMode ? withAllDays(week, ev.detail.blocks) : withDay(week, day, ev.detail.blocks),
          );
        }}
      ></shs-block-dialog>

      <shs-entity-picker-dialog
        multiple
        .hass=${this.hass}
        .open=${this._copyOpen}
        .heading=${this.localize("copy.title")}
        .description=${this.localize("copy.text", { name })}
        .emptyText=${this.localize("copy.nothing")}
        .confirmLabel=${this.localize("common.copy")}
        .entityIds=${Object.keys(this.hass.states).filter(
          (id) => id.startsWith("climate.") && id !== this.room.entity_id,
        )}
        .localize=${this.localize}
        @closed=${() => (this._copyOpen = false)}
        @picked=${(ev: CustomEvent) => this._copyToRooms(ev.detail.entityIds)}
      ></shs-entity-picker-dialog>

      <shs-room-settings-dialog
        .hass=${this.hass}
        .open=${this._settingsOpen}
        .room=${this.room}
        .housePresenceEntity=${this.state.presence.entity_id}
        .readOnly=${readOnly}
        .localize=${this.localize}
        @closed=${() => (this._settingsOpen = false)}
      ></shs-room-settings-dialog>

      <shs-dialog
        .open=${this._removeOpen}
        .heading=${this.localize("room.remove")}
        @closed=${() => (this._removeOpen = false)}
      >
        <p>${this.localize("room.remove_text", { name })}</p>
        <button slot="actions" class="text-button" @click=${() => (this._removeOpen = false)}>
          ${this.localize("common.cancel")}
        </button>
        <button slot="actions" class="filled-button danger" @click=${this._remove}>
          ${this.localize("common.remove")}
        </button>
      </shs-dialog>

      <shs-dialog
        .open=${this._vacationRemoveOpen}
        .heading=${this.localize("room.vacation_remove")}
        @closed=${() => (this._vacationRemoveOpen = false)}
      >
        <p>
          ${this.localize(
            this.state.vacation.over_away ? "room.vacation_remove_text_over" : "room.vacation_remove_text",
            { name },
          )}
        </p>
        <button slot="actions" class="text-button" @click=${() => (this._vacationRemoveOpen = false)}>
          ${this.localize("common.cancel")}
        </button>
        <button slot="actions" class="filled-button danger" @click=${this._removeVacation}>
          ${this.localize("common.remove")}
        </button>
      </shs-dialog>

      <shs-dialog
        .open=${this._dailyConfirmOpen}
        .heading=${this.localize("room.every_day_title")}
        @closed=${() => (this._dailyConfirmOpen = false)}
      >
        <p>${this.localize("room.every_day_text", { day: this._dayLabel(today) })}</p>
        <button slot="actions" class="text-button" @click=${() => (this._dailyConfirmOpen = false)}>
          ${this.localize("common.cancel")}
        </button>
        <button
          slot="actions"
          class="filled-button danger"
          @click=${() => {
            this._dailyConfirmOpen = false;
            this._dailyMode = true;
            this._dailyExpanded = true;
            this._saveWeek(withAllDays(week, week.days[today]));
          }}
        >
          ${this.localize("room.every_day_confirm")}
        </button>
      </shs-dialog>
    `;
  }

  static styles = [
    sharedStyles,
    toolbarStyles,
    css`
      :host {
        display: block;
      }
      .content {
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 16px;
        margin: 0 auto;
        max-width: 600px;
        padding: 16px 16px 32px;
      }
      .summary {
        padding: 16px;
      }
      .summary-row {
        align-items: center;
        display: flex;
        gap: 16px;
        justify-content: space-between;
      }
      .summary shs-resume-row {
        margin-top: 12px;
      }
      .summary-title {
        font-size: 16px;
        font-weight: 500;
        margin-bottom: 2px;
      }
      .notice {
        margin: 0;
        text-align: center;
      }
      .no-vacation {
        align-items: center;
        display: flex;
        flex-direction: column;
        gap: 12px;
        padding: 24px 16px;
        text-align: center;
      }
      .no-vacation > ha-svg-icon {
        --mdc-icon-size: 40px;
        color: var(--secondary-text-color);
      }
      .no-vacation p {
        margin: 0 0 4px;
        max-width: 480px;
      }
      .no-vacation button,
      .remove-vacation button {
        align-items: center;
        display: inline-flex;
        gap: 8px;
      }
      .remove-vacation {
        display: flex;
        justify-content: center;
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    "shs-room-view": RoomView;
  }
}
