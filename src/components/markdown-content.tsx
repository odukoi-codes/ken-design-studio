import { Link } from "@tanstack/react-router"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

function localPath(href: string) {
  if (!href.startsWith("https://kendesigners.com")) return null
  const url = new URL(href)
  return `${url.pathname}${url.hash}`
}

export function MarkdownContent({ content }: { content: string }) {
  return (
    <div className="markdown-content">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ href = "", children }) => {
            const path = localPath(href)
            if (path) {
              const pathname = path.split("#")[0] || "/"
              const hash = path.includes("#") ? path.split("#")[1] : undefined
              return (
                <Link to={pathname} hash={hash}>
                  {children}
                </Link>
              )
            }
            const external = href.startsWith("http")
            return (
              <a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
                {children}
              </a>
            )
          },
          img: ({ src, alt }) => (
            <img
              src={src}
              alt={alt ?? ""}
              width={1400}
              height={900}
              loading="lazy"
              className="my-6 h-auto w-full rounded-3xl bg-panel object-cover"
            />
          ),
          table: ({ children }) => <div className="overflow-x-auto"><table>{children}</table></div>,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
