//WAY OF CREATING JS COMPONENT WITH TYPE OF PROPS
import type { ReactNode } from 'react';

interface TabProps {
  children: ReactNode;      // le contenu du bouton (texte, icône…)
  onSelect: () => void;     // fonction appelée quand le bouton est cliqué
  isSelected: boolean;      // état actif ou non
}


export default function TabButton({children, onSelect, isSelected}:TabProps){
    return (
        <li className={isSelected ? 'active' : undefined} onClick={onSelect}>
            {children}
        </li>
    )
}