import Collapse from './components/Collapse/Collapse';

function App() {
  return (
    <div className="container py-5">
      <h2>Collapse</h2>
      <Collapse>
        <p>Этот текст появляется и исчезает при нажатии на кнопку.</p>
      </Collapse>

      <h2 className="mt-4">С кастомными надписями</h2>
      <Collapse collapsedLabel="Показать" expandedLabel="Скрыть">
        <p>А здесь кнопка с другими словами.</p>
      </Collapse>
    </div>
  );
}

export default App;