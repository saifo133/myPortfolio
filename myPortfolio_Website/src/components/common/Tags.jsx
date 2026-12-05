import Icon from "./Icon";
import { iconShapes, tagIcons } from "../../data/tagIcons";

export default function Tags({ items }) {
  return (
    <ul className="tags" dir="ltr">
      {items.map((x) => (
        <li key={x}>
          <Icon markup={iconShapes[tagIcons[x] || "code"]} />
          {x}
        </li>
      ))}
    </ul>
  );
}
