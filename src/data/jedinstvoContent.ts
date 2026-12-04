import type { LocaleKey, LodgeDictionary } from "./jedinstvoTypes";

export const JEDINSTVO_PHONE = "+381 66 30 00 42";
export const JEDINSTVO_PHONE_HREF = "tel:+38166300042";
export const JEDINSTVO_EMAIL = "office@jedinstvopd.com";
export const JEDINSTVO_INSTAGRAM = "https://www.instagram.com/jedinstvo_pd/";
export const JEDINSTVO_MAPS =
  "https://www.google.com/maps/search/?api=1&query=Planinarski+dom+Jedinstvo+Iriski+venac";

import { DICT_CIR } from "./jedinstvoCir";
import { DICT_LAT } from "./jedinstvoLat";
import { DICT_EN } from "./jedinstvoEn";

export const DICTIONARIES: Record<LocaleKey, LodgeDictionary> = {
  cir: DICT_CIR,
  lat: DICT_LAT,
  en: DICT_EN,
};
