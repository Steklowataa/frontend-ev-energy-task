interface Props {
  children: string;
  accent?: string;
}

export function PanelTitle({ children, accent }: Props) {
  return (
    <h1 className="font-heading text-lg font-extrabold uppercase leading-tight md:text-title">
      {children}
      {accent && <span className="block font-extrabold lowercase">{accent}</span>}
    </h1>
  );
}