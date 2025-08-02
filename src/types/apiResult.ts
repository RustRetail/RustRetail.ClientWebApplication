export interface Result {
  isSuccess: boolean;
  requestId: string;
  traceId: string;
}

export interface ValueResult<T> extends Result {
  data: T;
}

export interface Error {
  type: string;
  title: string;
  status: number;
  detail: string;
  instance: string;
  requestId: string;
  traceId: string;
  errors: ErrorDetail[];
}

export interface ErrorDetail {
  code: string;
  description: string;
  type: string;
  value: any | null;
}

export function isResult(result: unknown): result is Result {
  return (
    typeof result === "object" &&
    result !== null &&
    "isSuccess" in result &&
    !("data" in result)
  );
}

export function isValueResult<T>(result: unknown): result is ValueResult<T> {
  return (
    typeof result === "object" &&
    result !== null &&
    "isSuccess" in result &&
    "data" in result
  );
}

export function getFirstValidationError(error: any): string | null {
  if (
    error?.errors &&
    Array.isArray(error.errors) &&
    error.errors.length > 0 &&
    error.errors[0].type === "Validation" &&
    Array.isArray(error.errors[0].value) &&
    error.errors[0].value.length > 0
  ) {
    return error.errors[0].value[0].description;
  }
  return error?.detail || null;
}
