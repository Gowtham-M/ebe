import TopNav from "./TopNav";

export default function SitePage({ title, active = title, className, children }) {
  return (
    <>
      <TopNav active={active} />
      <main className={title ? "page content-panel" : className}>
        {title ? (
          <div className="container">
            <h1>{title}</h1>
            {children}
          </div>
        ) : children}
      </main>
    </>
  );
}
