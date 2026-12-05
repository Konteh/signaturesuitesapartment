import { useState } from "react"

import type { Page } from "@/types"
import Button from "@/components/ui/Button"
import Icon from "@/components/ui/Icon"

export default function Header({
  page,
  navigate,
}: {
  page: Page
  navigate: (page: Page) => void
}) {
  const [open, setOpen] = useState(false)
  const links: { label: string; page: Page }[] = [
    { label: "Home", page: "home" },
    { label: "Apartments", page: "apartments" },
    { label: "Stay options", page: "stay-options" },
    { label: "Amenities", page: "amenities" },
    { label: "About us", page: "about" },
    { label: "Contact", page: "contact" },
  ]
  return (
    <header className="header">
      <button
        className="brand"
        onClick={() => navigate("home")}
        aria-label="Signature Suites home"
      >
        <img
          className="brand-logo"
          src="/images/signature/logo.png"
          alt=""
          style={{ width: 45, height: 45 }}
        />
        <span>
          <strong>Signature Suites</strong>
          <small>The Gambia</small>
        </span>
      </button>
      <nav
        className={`nav ${open ? "nav--open" : ""}`}
        aria-label="Primary navigation"
      >
        {links.map((link) => (
          <button
            key={link.page}
            className={
              page === link.page ||
              (page === "detail" && link.page === "apartments")
                ? "active"
                : ""
            }
            onClick={() => {
              navigate(link.page)
              setOpen(false)
            }}
          >
            {link.label}
          </button>
        ))}
        <Button
          onClick={() => {
            navigate("contact")
            setOpen(false)
          }}
          kind="gold"
        >
          Enquire about a stay <Icon name="arrow" size={17} />
        </Button>
      </nav>
      <button
        className="menu-button"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        <Icon name={open ? "close" : "menu"} size={25} />
      </button>
    </header>
  )
}
