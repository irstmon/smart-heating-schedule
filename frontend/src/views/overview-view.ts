import {
  mdiArrowDown,
  mdiArrowUp,
  mdiBeach,
  mdiBriefcaseOutline,
  mdiCalendarAccount,
  mdiDrag,
  mdiHome,
  mdiMapMarkerRadius,
  mdiMenu,
  mdiPlus,
  mdiSort,
  mdiThermostat,
  mdiWalk,
} from "@mdi/js";
import { css, html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";

import { addRoom, reorderRooms, saveRoom, setPresenceMode, setVacationMode } from "../api";
import "../components/resume-row";
import "../components/schedule-bar";
import "../components/segment-control";
import "../dialogs/entity-picker-dialog";
import { uses12h, zonedTime } from "../format";
import { areaName, entityName, fireEvent, navigate, safeCustomElement, showToast } from "../ha";
import type { Localize } from "../localize";
import { blocksForWeekday, weekFor } from "../schedule";
import { manualChangeText, roomStatusText } from "../status";
import { renderSwitch, sharedStyles, toolbarStyles } from "../styles";
import { formatTemperature, limitsFor, roomTemperature } from "../temperature";
import type { HomeAssistant, PanelState, PresenceMode, Profile, Room, VacationMode } from "../types";

const PROFILE_ICONS: Record<Profile, string> = { home: mdiHome, vacation: mdiBeach, away: mdiWalk };

/** All scheduled thermostats with today's timeline, plus the Home/Away control. */
@safeCustomElement("shs-overview-view")
export class OverviewView extends LitElement {
  @property({ attribute: false }) hass!: HomeAssistant;
  @property({ attribute: false }) state!: PanelState;
  @property() prefix = "";
  @property({ type: Boolean }) narrow = false;
  @property({ attribute: false }) localize!: Localize;

  @state() private _addOpen = false;
  @state() private _reordering = false;
  /** The order while reordering, ahead of the server. */
  @state() private _order: string[] | null = null;
  @state() private _dragging: string | null = null;

  private get _readOnly() {
    return !this.hass.user?.is_admin;
  }

  private async _call(promise: Promise<unknown>) {
    try {
      await promise;
    } catch (err: any) {
      showToast(this, this.localize("error.save", { error: err?.message ?? String(err) }));
    }
  }

  private async _add(entityId: string) {
    this._addOpen = false;
    try {
      await addRoom(this.hass, entityId);
      navigate(`${this.prefix}/room/${entityId}`);
    } catch (err: any) {
      showToast(this, this.localize("error.save", { error: err?.message ?? String(err) }));
    }
  }

  private _presenceText(): string {
    const { presence } = this.state;
    if (presence.mode !== "auto") return this.localize("presence.forced");
    if (presence.detected_home === null) return this.localize("presence.detected_unknown");
    return this.localize(presence.detected_home ? "presence.detected_home" : "presence.detected_away");
  }

  private _vacationText(): string {
    const { vacation } = this.state;
    if (vacation.mode !== "auto") return this.localize(vacation.active ? "vacation.forced_on" : "vacation.forced_off");
    if (!vacation.entity_id) return this.localize("vacation.no_entity");
    if (vacation.detected === null) return this.localize("vacation.detected_unknown");
    return this.localize(vacation.detected ? "vacation.detected_on" : "vacation.detected_off");
  }

  /** Entity ids in the order to show; local changes win while reordering. */
  private _orderedIds(): string[] {
    const ids = this.state.rooms.map((room) => room.entity_id);
    if (!this._order) return ids;
    const kept = this._order.filter((id) => ids.includes(id));
    return [...kept, ...ids.filter((id) => !kept.includes(id))];
  }

  private _setOrder(order: string[], save: boolean) {
    this._order = order;
    if (save) this._call(reorderRooms(this.hass, order));
  }

  private _move(index: number, delta: number) {
    const order = [...this._orderedIds()];
    const [id] = order.splice(index, 1);
    order.splice(index + delta, 0, id);
    this._setOrder(order, true);
    // Keep the focus on the button that was pressed, now in another row.
    // At the top or bottom that button is disabled: focus the other one.
    this.updateComplete.then(() => {
      const row = this.renderRoot.querySelector(`li[data-id="${CSS.escape(id)}"]`);
      const pressed = row?.querySelector<HTMLElement & { disabled?: boolean }>(delta < 0 ? ".up" : ".down");
      const other = row?.querySelector<HTMLElement>(delta < 0 ? ".down" : ".up");
      (pressed && !pressed.disabled ? pressed : other)?.focus();
    });
  }

  /** Drag a row by its handle; works with mouse, pen and touch. */
  private _dragStart(ev: PointerEvent, id: string) {
    ev.preventDefault();
    const handle = ev.currentTarget as HTMLElement;
    handle.setPointerCapture(ev.pointerId);
    const before = this._orderedIds();
    this._dragging = id;
    const move = (moveEv: PointerEvent) => {
      const rows = [...this.renderRoot.querySelectorAll<HTMLElement>("li[data-id]")];
      const others = rows.filter((row) => row.dataset.id !== id);
      const index = others.filter((row) => {
        const rect = row.getBoundingClientRect();
        return rect.top + rect.height / 2 < moveEv.clientY;
      }).length;
      const order = others.map((row) => row.dataset.id!);
      order.splice(index, 0, id);
      if (order.join() !== this._orderedIds().join()) this._setOrder(order, false);
    };
    const end = () => {
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", end);
      handle.removeEventListener("pointercancel", end);
      this._dragging = null;
      const order = this._orderedIds();
      if (order.join() !== before.join()) this._setOrder(order, true);
    };
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", end);
    handle.addEventListener("pointercancel", end);
  }

  private _renderReorder() {
    const ids = this._orderedIds();
    return html`<ha-card class="reorder">
      <p class="secondary">${this.localize("overview.reorder_text")}</p>
      <ul>
        ${ids.map(
          (id, index) => html`<li data-id=${id} class=${this._dragging === id ? "dragging" : ""}>
            <span
              class="handle"
              title=${this.localize("overview.drag")}
              @pointerdown=${(ev: PointerEvent) => this._dragStart(ev, id)}
            >
              <ha-svg-icon .path=${mdiDrag}></ha-svg-icon>
            </span>
            <span class="reorder-text">
              <span class="name">${entityName(this.hass, id)}</span>
              <span class="secondary area">${areaName(this.hass, id) ?? this.localize("overview.no_area")}</span>
            </span>
            <ha-icon-button
              class="up"
              .path=${mdiArrowUp}
              .label=${this.localize("overview.move_up")}
              .disabled=${index === 0}
              @click=${() => this._move(index, -1)}
            ></ha-icon-button>
            <ha-icon-button
              class="down"
              .path=${mdiArrowDown}
              .label=${this.localize("overview.move_down")}
              .disabled=${index === ids.length - 1}
              @click=${() => this._move(index, 1)}
            ></ha-icon-button>
          </li>`,
        )}
      </ul>
      <div class="add">
        <button class="filled-button" @click=${() => this._stopReordering()}>${this.localize("common.done")}</button>
      </div>
    </ha-card>`;
  }

  private _stopReordering() {
    this._reordering = false;
    this._order = null;
  }

  protected render() {
    const showMenu = this.narrow || this.hass.dockedSidebar === "always_hidden";
    const scheduled = new Set(this.state.rooms.map((room) => room.entity_id));
    const available = Object.keys(this.hass.states).filter(
      (id) => id.startsWith("climate.") && !scheduled.has(id),
    );
    return html`
      <div class="toolbar">
        ${showMenu
          ? html`<ha-icon-button
              .path=${mdiMenu}
              .label=${"Menu"}
              @click=${() => fireEvent(this, "hass-toggle-menu")}
            ></ha-icon-button>`
          : nothing}
        <div class="title">${this.localize("title")}</div>
        ${!this._readOnly && this.state.rooms.length > 1
          ? html`<ha-icon-button
              class=${this._reordering ? "active" : ""}
              .path=${mdiSort}
              .label=${this.localize("overview.reorder")}
              @click=${() => (this._reordering ? this._stopReordering() : (this._reordering = true))}
            ></ha-icon-button>`
          : nothing}
      </div>

      <div class="content">
        <div class="modes">
        <ha-card class="presence">
          <div class="presence-header">
            <h2>${this.localize("presence.label")}</h2>
            <span class="secondary">${this._presenceText()}</span>
          </div>
          <shs-segment-control
            .label=${this.localize("presence.label")}
            .value=${this.state.presence.mode}
            .disabled=${this._readOnly}
            .options=${[
              { value: "auto", label: this.localize("presence.auto"), icon: mdiMapMarkerRadius },
              { value: "home", label: this.localize("presence.home"), icon: mdiHome },
              { value: "away", label: this.localize("presence.away"), icon: mdiWalk },
            ]}
            @value-changed=${(ev: CustomEvent) =>
              this._call(setPresenceMode(this.hass, ev.detail.value as PresenceMode))}
          ></shs-segment-control>
        </ha-card>
        <ha-card class="presence vacation">
          <div class="presence-header">
            <h2>${this.localize("vacation.label")}</h2>
            <span class="secondary">${this._vacationText()}</span>
          </div>
          <shs-segment-control
            .label=${this.localize("vacation.label")}
            .value=${this.state.vacation.mode}
            .disabled=${this._readOnly}
            .options=${[
              { value: "auto", label: this.localize("vacation.auto"), icon: mdiCalendarAccount },
              { value: "on", label: this.localize("vacation.on"), icon: mdiBeach },
              { value: "off", label: this.localize("vacation.off"), icon: mdiBriefcaseOutline },
            ]}
            @value-changed=${(ev: CustomEvent) =>
              this._call(setVacationMode(this.hass, ev.detail.value as VacationMode))}
          ></shs-segment-control>
        </ha-card>
        </div>

        ${this._reordering && this.state.rooms.length > 1
          ? this._renderReorder()
          : this.state.rooms.length
          ? html`<div class="rooms">${this.state.rooms.map((room) => this._renderRoom(room))}</div>`
          : html`<ha-card class="empty">
              <ha-svg-icon .path=${mdiThermostat}></ha-svg-icon>
              <h2>${this.localize("overview.empty_title")}</h2>
              <p class="secondary">${this.localize("overview.empty_text")}</p>
            </ha-card>`}
        ${this._readOnly
          ? html`<p class="secondary notice">${this.localize("read_only")}</p>`
          : this._reordering
          ? nothing
          : html`<div class="add">
              <button class="filled-button" @click=${() => (this._addOpen = true)}>
                <ha-svg-icon .path=${mdiPlus}></ha-svg-icon>${this.localize("overview.add")}
              </button>
            </div>`}
      </div>

      <shs-entity-picker-dialog
        .hass=${this.hass}
        .open=${this._addOpen}
        .heading=${this.localize("overview.choose")}
        .emptyText=${this.localize("overview.no_thermostats")}
        .entityIds=${available}
        .localize=${this.localize}
        @closed=${() => (this._addOpen = false)}
        @picked=${(ev: CustomEvent) => this._add(ev.detail.entityIds[0])}
      ></shs-entity-picker-dialog>
    `;
  }

  private _renderRoom(room: Room) {
    const stateObj = this.hass.states[room.entity_id];
    const unit = this.state.unit;
    const limits = limitsFor(stateObj, unit);
    const language = this.hass.locale.language;
    const h12 = uses12h(this.hass);
    const now = zonedTime(new Date(), this.hass.config.time_zone);
    const profile = room.status.profile;
    const week = weekFor(room, profile);
    const blocks = blocksForWeekday(week, now.weekday);
    const status = roomStatusText(room, this.localize, {
      unit,
      step: limits.step,
      h12,
      language,
      timeZone: this.hass.config.time_zone,
    });
    const current = roomTemperature(this.hass.states, room, unit);
    const area = areaName(this.hass, room.entity_id);
    // Rooms that don't use the house's profile say which one they use. On a
    // vacation day, rooms without a vacation schedule use home as expected.
    const houseProfile = this.state.presence.profile;
    const expected = houseProfile === "vacation" && !room.vacation ? "home" : houseProfile;
    const ownProfile = room.presence !== "house" || profile !== expected;
    const open = () => navigate(`${this.prefix}/room/${room.entity_id}`);

    return html`<ha-card class="room ${room.enabled ? "" : "disabled"}">
      <div class="room-header">
        <button class="room-title" @click=${open}>
          <span class="name">${entityName(this.hass, room.entity_id)}</span>
          <span class="secondary area"
            >${area ?? this.localize("overview.no_area")}${ownProfile
              ? html` · <span class="own-profile"
                    ><ha-svg-icon .path=${PROFILE_ICONS[profile]}></ha-svg-icon>${this.localize(
                      `presence.${profile}`,
                    )}</span
                  >`
              : nothing}</span
          >
        </button>
        ${renderSwitch(
          room.enabled,
          (enabled) => this._call(saveRoom(this.hass, room.entity_id, { enabled })),
          this.localize("room.enabled"),
          this._readOnly,
        )}
      </div>
      <button class="room-body" @click=${open} aria-label=${entityName(this.hass, room.entity_id)}>
        <div class="climate">
          ${current !== null
            ? html`<span class="current">${formatTemperature(current, unit, 0.1, false, language)}</span>`
            : html`<span class="secondary"
                >${!room.temperature_sensor && stateObj?.state === "unavailable" ? stateObj.state : "—"}</span
              >`}
        </div>
        <shs-schedule-bar
          .blocks=${blocks}
          .unit=${unit}
          .step=${limits.step}
          .language=${language}
          .offLabel=${this.localize("room.off")}
          .h12=${h12}
          .now=${room.enabled ? now.minutes : null}
        ></shs-schedule-bar>
        <div class="status ${status.error ? "error" : "secondary"}">${status.text}</div>
      </button>
      ${room.enabled && room.status.overridden
        ? html`<shs-resume-row
            .hass=${this.hass}
            .entityId=${room.entity_id}
            .localize=${this.localize}
            .detail=${manualChangeText(room, stateObj, this.localize, {
              unit,
              step: limits.step,
              h12,
              language,
              timeZone: this.hass.config.time_zone,
            })}
          ></shs-resume-row>`
        : nothing}
    </ha-card>`;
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
        max-width: 1200px;
        padding: 16px 16px 32px;
      }
      h2 {
        font-size: 18px;
        font-weight: 500;
        margin: 0;
      }
      .modes {
        display: grid;
        gap: 16px;
        grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      }
      .presence {
        display: flex;
        flex-direction: column;
        gap: 12px;
        padding: 16px;
      }
      .presence-header {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .presence shs-segment-control {
        max-width: 480px;
      }
      .rooms {
        display: grid;
        gap: 16px;
        grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      }
      .room {
        display: flex;
        flex-direction: column;
        padding: 12px 16px 16px;
      }
      .room.disabled shs-schedule-bar {
        opacity: 0.45;
      }
      .room-header {
        align-items: center;
        display: flex;
        gap: 8px;
        justify-content: space-between;
      }
      .room-title,
      .room-body {
        background: none;
        border: none;
        color: inherit;
        cursor: pointer;
        font: inherit;
        padding: 0;
        text-align: start;
      }
      .room-title {
        display: flex;
        flex: 1;
        flex-direction: column;
        min-width: 0;
        padding: 4px 0;
      }
      .room-title:focus-visible,
      .room-body:focus-visible {
        border-radius: 4px;
        outline: 2px solid var(--primary-color);
        outline-offset: 4px;
      }
      .name {
        font-size: 18px;
        font-weight: 500;
      }
      .area {
        font-size: 14px;
      }
      .own-profile {
        white-space: nowrap;
      }
      /* Keep the line as tall as the other cards' area line. */
      .own-profile ha-svg-icon {
        --mdc-icon-size: 14px;
        height: 14px;
        margin-inline-end: 2px;
        vertical-align: -2px;
        width: 14px;
      }
      .toolbar ha-icon-button.active {
        background: color-mix(in srgb, currentColor 16%, transparent);
        border-radius: 50%;
      }
      .reorder {
        margin: 0 auto;
        max-width: 600px;
        padding: 16px;
        width: 100%;
        box-sizing: border-box;
      }
      .reorder p {
        margin: 0 0 8px;
      }
      .reorder ul {
        list-style: none;
        margin: 0 0 16px;
        padding: 0;
      }
      .reorder li {
        align-items: center;
        border-radius: 8px;
        display: flex;
        gap: 8px;
        padding: 4px 0;
      }
      .reorder li.dragging {
        background: color-mix(in srgb, var(--primary-color) 12%, transparent);
      }
      .handle {
        color: var(--secondary-text-color);
        cursor: grab;
        display: flex;
        padding: 8px;
        touch-action: none;
      }
      li.dragging .handle {
        cursor: grabbing;
      }
      .reorder-text {
        display: flex;
        flex: 1;
        flex-direction: column;
        min-width: 0;
      }
      .reorder-text .name {
        font-size: 16px;
      }
      .room-body {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .climate {
        align-items: baseline;
        display: flex;
        gap: 12px;
        margin-top: 4px;
      }
      .current {
        font-size: 32px;
        font-weight: 400;
      }
      .status {
        font-size: 14px;
      }
      shs-resume-row {
        margin-top: 12px;
      }
      .empty {
        align-items: center;
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 32px 16px;
        text-align: center;
      }
      .empty ha-svg-icon {
        color: var(--secondary-text-color);
        --mdc-icon-size: 48px;
      }
      .empty p {
        margin: 0;
      }
      .add {
        display: flex;
        justify-content: center;
      }
      .add .filled-button {
        align-items: center;
        display: inline-flex;
        gap: 8px;
      }
      .notice {
        margin: 0;
        text-align: center;
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    "shs-overview-view": OverviewView;
  }
}
