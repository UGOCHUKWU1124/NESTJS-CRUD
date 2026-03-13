export class ResponseDto<T> {
  status: 'success' | 'error'
  message: string
  data: T
}