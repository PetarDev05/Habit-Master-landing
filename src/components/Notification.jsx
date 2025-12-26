const Notification = ({ showNotification }) => {
  return (
    <div
      className={`fixed left-1/2 w-[95%] min-[500px]:w-md -translate-x-1/2 p-3 rounded-lg bg-(--bg) z-40 text-(--heading) border-2 border-(--blue) text-md text-center transition-all duration-500 ${
        showNotification ? "top-3" : "-top-40"
      }`}
    >
      <p className="">
        Thanks for signing up!
        <br /> We’ll let you know when the Master is ready
      </p>
    </div>
  );
};

export default Notification;
