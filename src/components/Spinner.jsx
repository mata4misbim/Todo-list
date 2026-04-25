import { SyncLoader } from "react-spinners";

export default function Spinner({ loading }) {
  return (
    <SyncLoader
      color="#3b82f6"
      loading={loading}
      size={20}
      cssOverride={{ margin: "48px", textAlign: "center" }}
    />
  );
}
