import type { Scenario } from "./model";

/** Verify the original headset, take a loaner, or wait without claiming ambiguous gear. */
export const lanGearScenario = {
  id: "lan-gear", title: "Игровой стол: чья это гарнитура?", level: "A2", visual: "lan",
  goal: "Задайте вопрос о владельце, назовите метку и примите решение до матча.", start: "booth",
  scenes: {
    booth: {
      speaker: "Sam · event volunteer", line: "Two headsets are on this table. One has a blue sticker and one has an orange sticker.",
      situation: "Ваша метка синяя с M. Норина — оранжевая с N. Проверка звука через две минуты.",
      replies: [
        { id:"check", line:"Whose headset is this? Mine has a blue sticker.", next:"sticker", note:"Whose спрашивает о владельце. Mine заменяет my headset.", consequence:"Сэм переворачивает синюю гарнитуру и видит букву M." },
        { id:"borrow", line:"I can’t see my sticker from here. Is the spare headset yours?", next:"spare", note:"My перед существительным sticker; yours без существительного, потому что вещь уже названа.", consequence:"Сэм показывает гарнитуру, которую турнир выдаёт игрокам на один матч." },
      ],
    },
    sticker: {
      speaker:"Sam · event volunteer", line:"This one has an M on it. Nora’s headset has an N. Is this one yours?",
      situation:"Буквы можно прочитать даже в тусклом свете. Нужно подтвердить метку, прежде чем взять гарнитуру.",
      replies:[
        {id:"take",line:"Yes, that’s mine. Nora’s is the one with the orange sticker.",next:"own",note:"Mine стоит самостоятельно. В Nora’s уже понятен опущенный предмет headset.",consequence:"Вы забираете свою гарнитуру, а Норина остаётся на столе."},
        {id:"wait",line:"I’d like to check with Nora first. Please leave both headsets here.",next:"hold",note:"Вы не уверены, поэтому не называете вещь своей до проверки.",consequence:"Обе гарнитуры остаются у Сэма; вы пропускаете первую проверку звука."},
      ],
    },
    spare: {
      speaker:"Sam · event volunteer",line:"The spare headset is ours. You can use it for the first match.",
      situation:"Запасная гарнитура от организаторов. Её надо вернуть на стойку после первого матча.",
      replies:[
        {id:"loan",line:"I’ll take the spare, thanks. Mine can stay on the table for now.",next:"loaner",note:"Mine обозначает вашу гарнитуру, а the spare отличает выданную от неё.",consequence:"Вы успеваете к проверке звука с запасной гарнитурой. Сэм оставляет обе личные вещи на столе."},
        {id:"pass",line:"No, thanks. I’ll wait for my headset.",next:"hold",note:"My стоит перед headset. Вы отказываетесь от временной замены.",consequence:"Гарнитуры остаются на стойке, а вы ждёте подтверждения до начала матча."},
      ],
    },
    own:{speaker:"Sam · event volunteer",line:"Right. The one with the M is yours.",situation:"Вы взяли свою гарнитуру и успели проверить звук.",outcome:"resolved"},
    loaner:{speaker:"Sam · event volunteer",line:"Here’s the spare. Please bring it back after the match.",situation:"Вы играете с выданной гарнитурой и вернёте её после матча.",outcome:"compromise"},
    hold:{speaker:"Sam · event volunteer",line:"No problem. I’ll keep them here until we’re sure.",situation:"Вы пока без гарнитуры. Сэм проверит метки вместе с Норой.",outcome:"unresolved"},
  },
} satisfies Scenario;
