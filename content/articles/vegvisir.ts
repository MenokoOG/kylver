import type { Article } from "../../src/domain/content-schema.ts";

export const vegvisir: Article = {
  id: "vegvisir",
  title: "Vegvísir",
  claims: [
    {
      text: "The vegvísir is known from three Icelandic books of magic from the 1800s. The best known is the Huld manuscript, ÍB 383 4to, which Geir Vigfússon wrote in Akureyri in 1860. The sign is on page 60.",
      label: "historical",
      citations: [{ sourceId: "vlasaty-2019", section: "the manuscripts" }],
    },
    {
      text: "Beside the sign the Huld manuscript says: \"Beri maður stafi þessa á sér villist maður ekki í hríðum né vondu veðri þó ókunnugur sé.\" In English: whoever carries these staves will not lose the way in storms or bad weather, even on unknown ground. The translation is Kylver's.",
      label: "historical",
      citations: [{ sourceId: "vlasaty-2019", section: "the Huld manuscript text" }],
    },
    {
      text: "Vlasatý concludes that the vegvísir was not used in the Viking Age and did not come from it. He points to a gap of about 800 years, and thinks the sign most likely reached Iceland from England.",
      label: "historical",
      citations: [{ sourceId: "vlasaty-2019", section: "conclusion" }],
    },
    {
      text: "The vegvísir is an Icelandic stave. It is not a rune and not a bindrune, and it is far later than the Elder Futhark. Kylver shows it because people often meet it beside runes.",
      label: "modern",
      citations: [{ sourceId: "vlasaty-2019", section: "conclusion" }],
    },
  ],
};
