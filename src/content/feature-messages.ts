// Alerts sent by the December 2026 features. Data, so a French version can follow.

export const FEATURE_MESSAGES = {
  newQuiz: (title: string) => ({ title: "New quiz", body: `Try the quiz “${title}”. You see your score at once.` }),
  newWorksheet: (title: string) => ({ title: "New worksheet", body: `Your tutor shared the worksheet “${title}”.` }),
  newVideo: (title: string) => ({ title: "New video lesson", body: `“${title}” is ready to watch.` }),
  gameStarting: (title: string) => ({ title: "A live game is starting", body: `Join “${title}” now and play with your class.` }),
  roomOpen: (room: string) => ({ title: "Your class is open", body: `Your tutor has opened the live classroom for ${room}.` }),
  bookingMade: (who: string, when: string) => ({ title: "New lesson booked", body: `${who} booked a lesson on ${when}.` }),
  bookingAsked: (who: string, when: string) => ({ title: "Trial lesson asked", body: `${who} asked for a trial lesson on ${when}. Confirm or decline it.` }),
  bookingConfirmed: (when: string) => ({ title: "Lesson confirmed", body: `Your lesson on ${when} is confirmed.` }),
  bookingCancelled: (who: string, when: string) => ({ title: "Lesson cancelled", body: `${who} cancelled the lesson on ${when}.` }),
  bookingSoon: (who: string, when: string) => ({ title: "Lesson reminder", body: `Your lesson with ${who} starts ${when}.` }),
  creditGiven: (n: number, reason: string) => ({ title: n === 1 ? "You have a lesson credit" : `You have ${n} lesson credits`, body: `${reason}. Use it to book another lesson.` }),
  newSpeaking: (title: string) => ({ title: "New speaking task", body: `Record your answer to “${title}”.` }),
  speakingSent: (name: string, title: string) => ({ title: "Speaking to mark", body: `${name} recorded “${title}”.` }),
  speakingReleased: (title: string) => ({ title: "Your speaking score is ready", body: `Your tutor sent your score and feedback for “${title}”.` }),
  writtenSent: (name: string, mock: string) => ({ title: "Written mock to mark", body: `${name} sent ${mock} for marking.` }),
  writtenReleased: (mock: string) => ({ title: "Your written mock is marked", body: `Your marks and feedback for ${mock} are ready.` }),
  planTransfer: (name: string, amount: string) => ({ title: "Payment to check", body: `${name} says they have paid ${amount}. Check your account and confirm it.` }),
  planPaid: (amount: string, until: string) => ({ title: "Payment received, thank you", body: `We received ${amount}. Your plan runs until ${until}.` }),
  planNotFound: (amount: string) => ({ title: "Payment not found", body: `We could not find your payment of ${amount}. Please check it and send it again.` }),
  planEnding: (until: string) => ({ title: `Your plan ends ${until}`, body: "Renew it to keep everything open." }),
} as const;
