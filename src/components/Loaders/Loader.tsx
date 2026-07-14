import { ProgressBar } from "react-loader-spinner";

export default function Loader() {
  return (
    <div className="max-w-7xl w-full min-h-screen mx-auto flex justify-center items-center">
      <ProgressBar
        visible={true}
        height="100"
        width="100"
        color="#4fa94d"
        ariaLabel="progress-bar-loading"
        wrapperStyle={{}}
        wrapperClass=""
      />
    </div>
  );
}
