export const BackgroundBlobs = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Blob Fucsia Superior Izquierdo */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-fuchsia-600/30 blur-[120px] animate-blob"></div>

      {/* Blob Morado Centro Derecho */}
      <div
        className="absolute top-[30%] right-[-5%] w-[450px] h-[450px] rounded-full bg-purple-600/30 blur-[120px] animate-blob"
        style={{ animationDelay: '2s' }}
      ></div>

      {/* Blob Rosa Inferior */}
      <div
        className="absolute bottom-[-10%] left-[20%] w-[600px] h-[600px] rounded-full bg-pink-600/20 blur-[150px] animate-blob"
        style={{ animationDelay: '4s' }}
      ></div>
    </div>
  );
};