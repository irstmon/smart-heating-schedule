import { mdiThermostat } from "@mdi/js";
import { css, html, LitElement, nothing, type PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";

import "../components/dialog";
import { areaName, entityName, fireEvent, safeCustomElement } from "../ha";
import type { Localize } from "../localize";
import { sharedStyles } from "../styles";
import type { HomeAssistant } from "../types";

/** Show a search field for lists longer than this. */
const SEARCH_FROM = 8;

/**
 * Pick entities: thermostats, sensors or presence entities. In `multiple`
 * mode (copy schedule to rooms) it has checkboxes and a confirm button;
 * otherwise a click picks one entity. Long lists get a search field.
 * Fires `picked` ({entityIds}) or `closed`.
 */
@safeCustomElement("shs-entity-picker-dialog")
export class EntityPickerDialog extends LitElement {
  @property({ attribute: false }) hass!: HomeAssistant;
  @property({ type: Boolean }) open = false;
  @property() heading = "";
  @property() description = "";
  @property() emptyText = "";
  @property() confirmLabel = "";
  @property({ type: Boolean }) multiple = false;
  @property({ attribute: false }) entityIds: string[] = [];
  /** Icon in front of each entity in single mode. */
  @property({ attribute: false }) icon = mdiThermostat;
  @property({ attribute: false }) localize!: Localize;

  @state() private _selected = new Set<string>();
  @state() private _filter = "";

  protected willUpdate(changed: PropertyValues) {
    if (changed.has("open") && this.open) {
      this._selected = new Set();
      this._filter = "";
    }
  }

  private _matches(entityId: string, words: string[]): boolean {
    const text = [entityName(this.hass, entityId), areaName(this.hass, entityId) ?? "", entityId]
      .join(" ")
      .toLocaleLowerCase();
    return words.every((word) => text.includes(word));
  }

  private _toggle(entityId: string, checked: boolean) {
    const selected = new Set(this._selected);
    if (checked) selected.add(entityId);
    else selected.delete(entityId);
    this._selected = selected;
  }

  private _pick(entityIds: string[]) {
    fireEvent(this, "picked", { entityIds });
  }

  protected render() {
    const searchable = this.entityIds.length > SEARCH_FROM;
    const words = this._filter.toLocaleLowerCase().split(/\s+/).filter(Boolean);
    const items = this.entityIds
      .filter((entityId) => !words.length || this._matches(entityId, words))
      .sort((a, b) => entityName(this.hass, a).localeCompare(entityName(this.hass, b)));
    return html`<shs-dialog .open=${this.open} .heading=${this.heading} @closed=${() => fireEvent(this, "closed")}>
      ${this.description ? html`<p class="secondary">${this.description}</p>` : nothing}
      ${searchable
        ? html`<input
            class="search"
            type="search"
            .value=${this._filter}
            placeholder=${this.localize("common.search")}
            aria-label=${this.localize("common.search")}
            @input=${(ev: Event) => (this._filter = (ev.target as HTMLInputElement).value)}
          />`
        : nothing}
      ${items.length
        ? html`<ul>
            ${items.map((entityId) => {
              const area = areaName(this.hass, entityId);
              const label = html`<span class="name">${entityName(this.hass, entityId)}</span>
                <span class="secondary">${area ? `${area} · ` : ""}${entityId}</span>`;
              return html`<li>
                ${this.multiple
                  ? html`<label class="item">
                      <input
                        type="checkbox"
                        .checked=${this._selected.has(entityId)}
                        @change=${(ev: Event) => this._toggle(entityId, (ev.target as HTMLInputElement).checked)}
                      />
                      <span class="text">${label}</span>
                    </label>`
                  : html`<button class="item" @click=${() => this._pick([entityId])}>
                      <ha-svg-icon
                        class=${this.icon === mdiThermostat ? "thermostat" : ""}
                        .path=${this.icon}
                      ></ha-svg-icon>
                      <span class="text">${label}</span>
                    </button>`}
              </li>`;
            })}
          </ul>`
        : html`<p class="secondary">${searchable ? this.localize("common.no_matches") : this.emptyText}</p>`}
      <button slot="actions" class="text-button" @click=${() => fireEvent(this, "closed")}>
        ${this.localize("common.cancel")}
      </button>
      ${this.multiple
        ? html`<button
            slot="actions"
            class="filled-button"
            ?disabled=${!this._selected.size}
            @click=${() => this._pick([...this._selected])}
          >
            ${this.confirmLabel}
          </button>`
        : nothing}
    </shs-dialog>`;
  }

  static styles = [
    sharedStyles,
    css`
      p {
        margin: 0 0 12px;
      }
      .search {
        background: none;
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 8px;
        box-sizing: border-box;
        color: inherit;
        font: inherit;
        margin-bottom: 8px;
        padding: 10px 12px;
        width: 100%;
      }
      .search:focus {
        border-color: var(--primary-color);
        outline: none;
      }
      ul {
        list-style: none;
        margin: 0 -8px;
        padding: 0;
      }
      .item {
        align-items: center;
        background: none;
        border: none;
        border-radius: 8px;
        box-sizing: border-box;
        color: inherit;
        cursor: pointer;
        display: flex;
        font: inherit;
        gap: 16px;
        padding: 10px 8px;
        text-align: start;
        width: 100%;
      }
      .item:hover,
      .item:focus-visible {
        background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
        outline: none;
      }
      input {
        accent-color: var(--primary-color);
        height: 18px;
        width: 18px;
      }
      ha-svg-icon {
        color: var(--state-icon-color);
        flex-shrink: 0;
      }
      ha-svg-icon.thermostat {
        color: var(--state-climate-heat-color, var(--state-icon-color));
      }
      .text {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
      .text .secondary {
        font-size: 13px;
        overflow: hidden;
        text-overflow: ellipsis;
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    "shs-entity-picker-dialog": EntityPickerDialog;
  }
}
