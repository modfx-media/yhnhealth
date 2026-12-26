type GoogleFavoritesTheme = "light" | "dark";
type GoogleFavoritesLabel = "default" | "source" | "creator";

type GoogleFavoritesButtonProps = {
  theme?: GoogleFavoritesTheme;
  label?: GoogleFavoritesLabel;
  className?: string;
};

/** Renders Google's official Add to favorites control (requires publisher.js in the layout). */
export default function GoogleFavoritesButton({
  theme = "light",
  label = "source",
  className,
}: GoogleFavoritesButtonProps) {
  return (
    <div
      {...({ "google-favorites-btn": "" } as Record<string, string>)}
      data-theme={theme}
      data-label={label}
      className={className}
    />
  );
}