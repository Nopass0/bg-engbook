import type { Scenario } from "./model";

export const iceRinkScenario = {
  id: "ice-rink", title: "На катке: выбрать пару или остаться у борта", level: "A2", visual: "ice-rink",
  goal: "Сравните две пары и сообщите сотруднику, что будете делать.", start: "bench",
  scenes: {
    bench: {speaker:"Mina · rentals",line:"These two pairs are the same size. How do the blue ones feel?",
      situation:"Вы сидите у стойки. Обе пары одного размера; синие мягче, но ощущения от пятки пока неясны.",
      replies:[
        {id:"compare",line:"They aren’t as stiff as the black ones. Can I check the fit here?",next:"fitting",note:"Not as stiff as означает «менее жёсткие», а не «одинаковые по жёсткости».",consequence:"Мина предлагает спокойно проверить посадку, не выходя на лёд."},
        {id:"room",line:"They don’t have as much room as my own skates. Is there another pair?",next:"stock",note:"Room здесь — неисчисляемое свободное место. Его сравниваем через as much room as.",consequence:"Мина проверяет, нет ли ещё одной пары на складе."},
      ]},
    fitting:{speaker:"Mina · rentals",line:"How do they feel now? You can keep trying them here if you’re not sure.",
      situation:"После примерки вы можете подтвердить, что пара сидит удобно, или остаться у стойки.",
      replies:[
        {id:"keep",line:"They feel as comfortable as my own skates. I’ll take this pair.",next:"issued",note:"Положительное as comfortable as означает равенство, но только по удобству.",consequence:"Сотрудник выдаёт подходящие коньки."},
        {id:"wait",line:"They still aren’t as comfortable as mine. I’ll wait for a different pair.",next:"waiting",note:"Mine заменяет my own skates, не меняя объект сравнения.",consequence:"Вы оставляете эту пару и ждёте другой размер у стойки."},
      ]},
    stock:{speaker:"Mina · rentals",line:"Nothing else in your size right now. A pair might come back in ten minutes.",
      situation:"Другой пары пока нет. Время возврата приблизительное.",
      replies:[
        {id:"try-later",line:"I’ll wait, thanks. I need as much room as I have in my own skates.",next:"waiting",note:"После второго as можно поставить целую часть предложения: as I have in my own skates.",consequence:"Вы ждёте подходящую пару, не беря тесные коньки."},
        {id:"watch",line:"I’ll sit this one out and watch from the bench.",next:"watched",note:"Sit this one out значит пропустить именно эту попытку, не отказаться навсегда.",consequence:"Вы остаётесь зрителем и возвращаете пару."},
      ]},
    issued:{speaker:"Mina · rentals",line:"These are yours for this session.",situation:"Подходящая пара выдана.",outcome:"resolved"},
    waiting:{speaker:"Mina · rentals",line:"I’ll call you when a different pair comes back.",situation:"Вы ждёте, выдача ещё не состоялась.",outcome:"compromise"},
    watched:{speaker:"Mina · rentals",line:"The benches are on the left.",situation:"В эту сессию вы остались у борта без коньков.",outcome:"unresolved"},
  },
} satisfies Scenario;
