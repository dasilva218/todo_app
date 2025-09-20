
export function formatPriority(param: string) {
  switch (param) {
    case "Urgente": return "badge-error"

      break;
    case "Moyen": return "badge-warning"

      break;
    case "Basse": return "badge-success"

      break;
    default:
      return ""
      break;
  }
}