import type { Scenario } from "./model";

export const partsCounterScenario = {
  id: "parts-counter", title: "Радиорынок: ремень для плеера", level: "B1", visual: "parts-counter",
  goal: "Попросите конкретный ремень, найдите замену или отложите деталь до проверки.", start: "counter",
  scenes: {
    counter: {speaker:"Ari · seller", line:"There are two belts on the counter. The one on the left is loose.",
      situation:"Первый ремень провисает. Второй пока не проверяли.",
      replies:[
        {id:"second",line:"Could I try the other belt?",next:"fit",note:"The other точно указывает на оставшийся из двух.",consequence:"Ари устанавливает второй ремень. Он не провисает."},
        {id:"spare",line:"Have you got another belt in this size?",next:"box",note:"Another не ограничивает выбор двумя деталями на столе.",consequence:"Ари достаёт коробку с запасными ремнями."},
      ]},
    fit: {speaker:"Ari · seller",line:"This one fits. I can sell it now or set it aside while you test the player.",
      situation:"Ремень нужной длины, но плеер ещё не включали.",
      replies:[
        {id:"buy",line:"I’ll take this one. The other is too loose.",next:"bought",note:"Теперь the other указывает на проверенный и отвергнутый ремень.",consequence:"Вы оплачиваете подходящий ремень."},
        {id:"reserve",line:"Could you set this one aside? I’ll test the player first.",next:"reserved",note:"This one показывает текущую деталь; set aside означает отложить, а не продать.",consequence:"Ари кладёт ремень в подписанный пакет."},
      ]},
    box: {speaker:"Ari · seller",line:"Not in that size. The others in this box are smaller.",
      situation:"Все оставшиеся в этой коробке меньше нужного размера.",
      replies:[
        {id:"sizes",line:"Do you have any other sizes at the next stall?",next:"referred",note:"Other стоит перед sizes. Про весь остаток одной коробки Ари уже сказал the others.",consequence:"Вы узнаёте номер соседнего прилавка; покупать неподходящий ремень не надо."},
        {id:"hold",line:"Could you set the other belt from the counter aside? I haven’t tried it yet.",next:"reserved",note:"Уточнение from the counter возвращает разговор к первой известной паре.",consequence:"Второй ремень с прилавка отложен, но покупка не подтверждена."},
      ]},
    bought:{speaker:"Ari · seller",line:"Here’s the right belt. Keep the receipt.",situation:"Подходящую деталь купили; чек у вас.",outcome:"resolved"},
    reserved:{speaker:"Ari · seller",line:"It’s in the bag with your name on it. Come back before noon.",situation:"Ремень отложили до полудня без оплаты.",outcome:"compromise"},
    referred:{speaker:"Ari · seller",line:"Try stall eight. They carry older sizes.",situation:"У Ари подходящего запаса нет, но есть другой прилавок.",outcome:"unresolved"},
  },
} satisfies Scenario;
