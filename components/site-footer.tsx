export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-2 py-8 text-base text-muted sm:flex-row sm:justify-between">
        <p>Mohammad Almasri, software engineer</p>
        <p>
          Colours and type follow the{" "}
          <a href="https://www.matterix.no" className="text-link">
            Matterix
          </a>{" "}
          visual identity.
        </p>
      </div>
    </footer>
  );
}
