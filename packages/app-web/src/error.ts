export class ServerError extends Error {
	constructor(
		message: string,
		public readonly code = 500,
	) {
		super(message);
	}
}
