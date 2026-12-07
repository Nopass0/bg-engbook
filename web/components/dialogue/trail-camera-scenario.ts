import type { Scenario } from "./model";

/** Close the battery question, test a possible obstruction, or defer an unsupported claim. */
export const trailCameraScenario = {
  id: "trail-camera", title: "Лесная камера: что случилось ночью?", level: "B2", visual: "trail-camera",
  goal: "Отделите вывод по журналу от возможной причины тёмного кадра.", start: "desk",
  scenes: {
    desk: {
      speaker:"Riva · trail volunteer", line:"Nothing was recorded after two fourteen. There’s also a dark frame just before that.",
      situation:"Камера у реки. У вас два разных вопроса: почему остановилась запись и почему один кадр чёрный.",
      replies:[
        {id:"log",line:"It might have lost power. Can we check the battery log?",next:"power",note:"Пока журнал не открыт, might have оставляет место для проверки.",consequence:"Рива открывает журнал, где в 02:14 отмечены нулевой заряд и выключение."},
        {id:"lens",line:"A branch might have covered the lens. Let’s check the earlier frames.",next:"frames",note:"Вы предлагаете версию для одного тёмного кадра, а не причину остановки записи.",consequence:"На ранних кадрах есть тёмное пятно, но нельзя отличить ветку от крышки."},
      ],
    },
    power:{
      speaker:"Riva · trail volunteer",line:"The log shows zero charge and shutdown at two fourteen. The card still has room.",
      situation:"Версия о разряде подтверждается, а тёмный кадр остаётся отдельным вопросом.",
      replies:[
        {id:"record",line:"The battery must have run out at two fourteen. Let’s log that and replace it.",next:"fixed",note:"Must have — сильный вывод из двух записей. Не распространяйте его на тёмный кадр.",consequence:"Вы меняете батарейки и записываете причину остановки, отдельно помечая тёмный кадр."},
        {id:"defer",line:"The battery must have run out, but let’s leave the dark frame unclassified.",next:"deferred",note:"Сохраняете границу: причину отключения знаем, что было перед объективом — нет.",consequence:"В отчёте остаётся вопрос о снимке; отдельную проверку сегодня не запускают."},
      ],
    },
    frames:{
      speaker:"Riva · trail volunteer",line:"The frame is too dark to tell. And the camera was still in its case at midnight.",
      situation:"Подтвердить ветку нельзя. Зато камера точно не могла снимать реку до установки в 01:00.",
      replies:[
        {id:"test",line:"It can’t have filmed the river at midnight. A branch might have blocked it later. Let’s make a test clip.",next:"trial",note:"Can’t have исключает только полночь. Might have сохраняет версию о более позднем кадре.",consequence:"На камере ставят новую метку времени и делают короткую контрольную запись для сравнения."},
        {id:"hold",line:"A branch might have blocked it, but we can’t tell from this frame alone.",next:"deferred",note:"Might have уместно без достаточных улик. Эта реплика не обещает точного диагноза.",consequence:"Вы сохраняете исходные кадры и оставляете причину тёмного снимка открытой."},
      ],
    },
    fixed:{speaker:"Riva · trail volunteer",line:"The new batteries are in. The camera is recording again.",situation:"Причину остановки занесли в журнал. После замены питание восстановилось.",outcome:"resolved"},
    trial:{speaker:"Riva · trail volunteer",line:"Let’s keep both clips. We can compare them tomorrow.",situation:"Старую улику сохранили, новый тест записали. Ветка остаётся версией.",outcome:"compromise"},
    deferred:{speaker:"Riva · trail volunteer",line:"We’ll leave that frame unclassified for now.",situation:"Неподтверждённая версия не попала в отчёт как факт. Разбор снимка отложен.",outcome:"unresolved"},
  },
} satisfies Scenario;
