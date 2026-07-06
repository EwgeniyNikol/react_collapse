import { useState } from 'react';
import './Collapse.css';

interface CollapseProps {
  collapsedLabel?: string;
  expandedLabel?: string;
  children: React.ReactNode;
}

function Collapse({ collapsedLabel = 'Развернуть', expandedLabel = 'Свернуть', children }: CollapseProps) {
  const [isOpen, setOpen] = useState(false);

  return (
    <div>
      <button className="btn btn-primary mb-2" onClick={() => setOpen(!isOpen)}>
        {isOpen ? expandedLabel : collapsedLabel}
      </button>
      <div className={`collapse-content ${isOpen ? 'open' : ''}`}>
        <div className="card card-body">{children}</div>
      </div>
    </div>
  );
}

export default Collapse;