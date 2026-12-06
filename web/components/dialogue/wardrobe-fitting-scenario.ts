import type { Scenario } from "./model";

/** Agree to a timed alteration, arrange a spare fitting, or keep the jacket. */
export const wardrobeFittingScenario = {
  id:"wardrobe-fitting", title:"Примерка: успеет ли ателье к спектаклю?", visual:"wardrobe",
  level:"B1", start:"counter", goal:"Объясните, какую работу поручаете, и уточните, что будет готово к шести.",
  scenes:{
    counter:{
      speaker:"Maya · wardrobe", line:"The jacket fits at the shoulders, but it’s loose at the waist. What would you like to do?",
      situation:"Спектакль в семь, костюм нужен к шести. На стойке частично повреждённая куртка.",
      replies:[
        {id:"alter",line:"Can we have the jacket taken in by six?",next:"repair",note:"Have the jacket taken in означает поручить ушивку, не сесть за машинку самому.",consequence:"Мая уточняет, какие работы успеет выполнить."},
        {id:"spare",line:"Could you check whether there’s a spare jacket in my size?",next:"backup",note:"Check whether просит проверить наличие; запасной костюм пока не подтверждён.",consequence:"Мая находит запасную куртку и предлагает примерить её."},
      ],
    },
    repair:{
      speaker:"Maya · wardrobe",line:"I can take it in by six, but I can’t replace the zip before tomorrow.",
      situation:"Переделка по ширине возможна сегодня, замена молнии нет. Выберите, что согласовать.",
      replies:[
        {id:"waist",line:"Let’s have the waist taken in today. Please leave the zip as it is.",next:"pickup",note:"Have the waist taken in ограничивает заказ одной переделкой. Please leave … исключает замену.",consequence:"Мая записывает одну работу и время выдачи шесть."},
        {id:"keep",line:"I need both alterations. I’ll take it back for now.",next:"none",note:"For now обозначает временное решение; из реплики не следует новый заказ.",consequence:"Вы забираете куртку без переделок и без брони."},
      ],
    },
    backup:{
      speaker:"Maya · wardrobe",line:"There’s a spare, but we need to check the sleeve length.",
      situation:"Запасная куртка есть, но посадку ещё нужно проверить.",
      replies:[
        {id:"fit",line:"Could I try it on at five? I’ll have Oliver check the sleeves.",next:"fitting",note:"Have Oliver check называет исполнителя. После have с именем используется check, не to check.",consequence:"В пять назначена примерка запасной куртки; ремонт исходной не заказан."},
        {id:"leave",line:"I can’t make it at five. I’ll keep my own jacket for now.",next:"none",note:"Can’t make it означает, что не получается прийти к этому времени.",consequence:"Мая не удерживает запасной костюм и не берёт исходный в работу."},
      ],
    },
    pickup:{speaker:"Maya · wardrobe",line:"Collect it at six. The waist will be taken in, and we’ll leave the zip alone.",situation:"Ушивка и выдача подтверждены; замена молнии не входит в заказ.",outcome:"resolved"},
    fitting:{speaker:"Maya · wardrobe",line:"I’ll put the spare jacket aside for your five o’clock fitting.",situation:"Подтверждена примерка запасного костюма, исходный остаётся у вас.",outcome:"compromise"},
    none:{speaker:"Maya · wardrobe",line:"All right. I won’t start any work or reserve the spare.",situation:"Заказа и брони нет. Можно переиграть и выбрать другой вариант.",outcome:"unresolved"},
  },
} satisfies Scenario;
