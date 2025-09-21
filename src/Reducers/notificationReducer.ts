export type NotificationAction =
  | { type: "SHOW_NOTIFICATION"; payload: string }
  | { type: "CLEAR_NOTIFICATION" };

const initialState = "";

export default function notificationReducer(
  state = initialState,
  action: NotificationAction
): string {
  switch (action.type) {
    case "SHOW_NOTIFICATION":
      return action.payload;
    case "CLEAR_NOTIFICATION":
      return "";
    default:
      return state;
  }
}