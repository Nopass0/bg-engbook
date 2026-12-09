import type { Scenario } from "./model";

export const galleryOpeningScenario = {
  id: "gallery-opening", title: "Перед открытием: две гравюры и один спорный угол", level: "B2", visual: "gallery-opening",
  goal: "Скажите, кто завершил проверку, и решите, что безопасно отдать в зал.", start: "desk",
  scenes: {
    desk: { speaker: "Maya · curator", line: "We open in twenty minutes. Which print can go up?",
      situation: "У первой гравюры лист состояния подписан. Вторую хочется повесить рядом, но на её рамке видна царапина.",
      replies: [
        { id:"ready-first", line:"Having checked the loan list, I signed off on the first print.", next:"frame", note:"Оба действия сделал I. Having checked ставит сверку раньше утверждения.", consequence:"Майя разрешает поставить первую работу и вместе с вами смотрит вторую." },
        { id:"check-second", line:"After you checked the seal, I noticed a mark on the second frame.", next:"recheck", note:"You checked, I noticed: два разных исполнителя, поэтому оставляем After.", consequence:"Майя останавливает подготовку второй работы и просит показать отметку." },
      ]},
    frame: { speaker:"Maya · curator", line:"The mark is on the spare mount. The print itself is fine. We can replace the mount.",
      situation:"Общий осмотр подтвердил: повреждён сменный элемент, а не гравюра.",
      replies:[
        {id:"replace", line:"Having replaced the mount, we can put both prints up.", next:"both", note:"Сначала меняем паспарту, только потом вывешиваем. Having не значит «уже поменяли» вне этой последовательности.", consequence:"Команда меняет паспарту и открывает зал с двумя работами."},
        {id:"one", line:"Let’s open with one print. I’ll keep the other one back for now.", next:"one-print", note:"For now обозначает временное решение, а не отказ навсегда.", consequence:"Первая работа в зале вовремя, вторая ждёт следующей смены."},
      ]},
    recheck: { speaker:"Maya · curator", line:"I’m not sure the mark is on the mount. Do we hold back one print, or pause the room?",
      situation:"Быстро подтвердить состояние второй не получилось. Первую можно показать отдельно.",
      replies:[
        {id:"one-safe", line:"Having checked the first print, I’m happy to show it on its own.", next:"one-print", note:"Первую работу проверил говорящий. Проверка завершена до решения показать её одну.", consequence:"В зал поступает только подтверждённая работа."},
        {id:"pause-room", line:"Let’s pause the room until the conservator can check the frame.", next:"paused", note:"Until задаёт границу ожидания. Это не утверждение о том, что проверка состоялась.", consequence:"Открытие этого зала переносится до заключения специалиста."},
      ]},
    both: { speaker:"Maya · curator", line:"Both prints are up, with the correct captions.", situation:"Экспозиция готова целиком после замены паспарту.", outcome:"resolved" },
    "one-print": { speaker:"Maya · curator", line:"We’ll open with one print and leave a note for the next shift.", situation:"Выставка открывается частично. Вторая работа остаётся в запаснике.", outcome:"compromise" },
    paused: { speaker:"Maya · curator", line:"I’ll let the team know this room is still closed.", situation:"Работы не выставлены до дополнительной проверки.", outcome:"unresolved" },
  },
} satisfies Scenario;
