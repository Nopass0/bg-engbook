import type { Scenario } from "./model";

export const photoScenario = {
  id: "photo-walk", title: "Фотопрогулка: сколько кадров успеем?", level: "B1",
  visual: "photo", start: "meet",
  goal: "Сообщите про батареи и свет так, чтобы группа выбрала выполнимый маршрут.",
  scenes: {
    meet: {
      speaker: "Maya · walk host", line: "There are eight of us, two spare batteries and ten minutes before dark. Can we take one group shot here?",
      situation: "Для одного кадра нужна всего одна батарея. Для долгого обхода света мало.",
      replies: [
        { id: "have", line: "We have a few spare batteries, so one group shot is fine.", next: "light",
          note: "A few обращает внимание на имеющийся запас. Для одного кадра его хватает.",
          consequence: "Майя достаёт штатив, но спрашивает, хватит ли света обойти реку." },
        { id: "units", line: "We have a little spare batteries, so let’s go the long way.", next: "repair",
          note: "Батареи считаются поштучно: a few batteries. Запас батарей ничего не говорит об оставшемся свете.",
          consequence: "Майя просит разделить два вопроса: питание камеры и время до темноты." },
      ],
    },
    repair: {
      speaker: "Maya · walk host", line: "We can count the batteries. What can we say about the daylight?",
      situation: "Можно уточнить план или отложить съёмку.",
      replies: [
        { id: "correct", line: "A few spare batteries, but little daylight. Let’s take the photo here.", next: "photo",
          note: "A few + батареи, little + запас света. Предупреждение объясняет короткий маршрут.",
          consequence: "Группа ставит штатив здесь и успевает сняться." },
        { id: "pause", line: "Let’s leave the photo for another evening.", next: "skip",
          note: "Фраза честно переносит съёмку. Это не сообщение о том, что батарей совсем нет.",
          consequence: "Группа расходится, а кадр переносится без обещания конкретной даты." },
      ],
    },
    light: {
      speaker: "Maya · walk host", line: "There is a little daylight left. Do we have enough for the detour?",
      situation: "Свет ещё есть, но наличие небольшого запаса не равно достаточности.",
      replies: [
        { id: "short", line: "There’s little daylight left for the detour. Let’s take the group shot here.", next: "photo",
          note: "Little подчёркивает нехватку для обхода, а не полное отсутствие света.",
          consequence: "У воды делают общий кадр, а длинный маршрут откладывают." },
        { id: "trade", line: "We have a little daylight. Let’s skip the group shot and take one photo from the bridge.", next: "bridge",
          note: "A little сообщает о некотором запасе; одно короткое действие соответствует этому запасу.",
          consequence: "Группа меняет цель, успевает сделать один снимок реки, но не общий портрет." },
      ],
    },
    photo: { speaker: "Maya · walk host", line: "We got the group shot just in time. Let’s pack up.", situation: "Снимок готов до темноты; обход не понадобился.", outcome: "resolved" },
    bridge: { speaker: "Maya · walk host", line: "Good shot from the bridge. We’ll do the group photo another day.", situation: "Есть снимок реки, но групповой портрет отложен.", outcome: "compromise" },
    skip: { speaker: "Maya · walk host", line: "All right. I’ll ask the group about next week.", situation: "Снимка сегодня нет, новую встречу ещё не назначили.", outcome: "unresolved" },
  },
} as const satisfies Scenario;
