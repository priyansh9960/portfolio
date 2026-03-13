import React, { useState } from 'react';
import Page1 from './components/Page1';
import Page2 from './components/Page2';
import Page3 from './components/Page3';

const App: React.FC = () => {
    const [currentPage, setCurrentPage] = useState<number>(1);

    const handleNext = () => {
        setCurrentPage((prev) => prev + 1);
    };

    return (
        <div style={{ width: '100%', height: '100%' }}>
            {currentPage === 1 && <Page1 onNext={handleNext} />}
            {currentPage === 2 && <Page2 onNext={handleNext} />}
            {currentPage === 3 && <Page3 />}
        </div>
    );
};

export default App;
