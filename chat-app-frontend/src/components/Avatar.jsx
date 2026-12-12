import { colorFor } from "../utils";

function Avatar({ text }) {
  return (
    <span className="avatar" style={{ background: colorFor(text) }} aria-hidden="true">
      {text.charAt(0).toUpperCase()}
    </span>
  );
}

export default Avatar;
