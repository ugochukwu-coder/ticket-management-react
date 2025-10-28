export const allowedStatuses = ["open", "in_progress", "closed"];

export function validateTicketPayload(payload){
  const errors = {};
  if(!payload.title || payload.title.trim().length < 3){
    errors.title = "Title must be at least 3 characters.";
  }
  if(!payload.status || !allowedStatuses.includes(payload.status)){
    errors.status = "Status must be one of: open, in_progress, closed.";
  }
  if(payload.description && payload.description.length > 2000){
    errors.description = "Description is too long (max 2000 chars).";
  }
  return errors;
}
