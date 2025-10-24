//WAY OF CREATING JS COMPONENT WITH TYPE OF PROPS
import type { ReactNode } from 'react';

interface FoundationProps {
  image: string;
  title: string;
  children: ReactNode;
  onClick?: () => void;
  isActive?: boolean;
}

export default function Foundation({ image, title, onClick, isActive, children }: FoundationProps) {
  return (
    <li
      className={isActive ? "active" : ""}
      onClick={onClick}
      style={{ cursor: "pointer", transition: "transform 0.2s" }}
    >
      <img
        src={image}
        alt={title}
        style={{
          width: "100%",
          borderRadius: "8px",
          marginBottom: "0.5rem",
        }}
      />
      <h3>{title}</h3>
      {children}
    </li>
  );
}
