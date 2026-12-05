import Icon from "./Icon";

export default function Button({
  href,
  icon,
  children,
  variant = "",
  ...rest
}) {
  const className = `btn ${variant}`;
  const content = (
    <>
      <Icon name={icon} />
      <span>{children}</span>
    </>
  );
  if (!href)
    return (
      <button type="button" className={className} {...rest}>
        {content}
      </button>
    );
  const newTab = href.startsWith("http") || href === "#degree";
  return (
    <a
      className={className}
      href={href}
      {...(newTab && { target: "_blank", rel: "noopener" })}
      {...rest}
    >
      {content}
    </a>
  );
}
