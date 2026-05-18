import React from 'react';

const dataTicks = Array.from({ length: 24 }, (_, index) => index);

const SciFiBackground: React.FC = () => {
    return (
        <div className="sci-fi-background" aria-hidden="true">
            <div className="sci-fi-grid" />
            <div className="sci-fi-perspective-grid" />
            <div className="sci-fi-scanline" />

            <div className="circuit circuit-a" />
            <div className="circuit circuit-b" />
            <div className="circuit circuit-c" />

            <div className="data-column data-column-left">
                {dataTicks.map((tick) => (
                    <span key={tick} style={{ animationDelay: `${tick * 90}ms` }} />
                ))}
            </div>

            <div className="data-column data-column-right">
                {dataTicks.map((tick) => (
                    <span key={tick} style={{ animationDelay: `${tick * 120}ms` }} />
                ))}
            </div>
        </div>
    );
};

export default SciFiBackground;
