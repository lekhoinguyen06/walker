type WalkerErrorProps = {
  message: string;
  retry?: boolean;
  detail?: string;
};

export class WalkerError extends Error {
  retry: boolean;
  detail?: string;

  constructor(props: WalkerErrorProps) {
    super(props.message);
    this.name = "WalkerError";
    this.retry = props.retry ?? true;
    this.detail = props.detail;
  }
}

export const WALKER_MISTAKE_MSG = "Walker is making a mistake, hang on.";
export const DEVELOPER_MISTAKE_MSG = "Something went wrong.";
