export default function TextInput({ as: Tag = "input", ...props }) {
  return <Tag {...props} className="input w-full rounded-lg border-base-300 bg-base-100 text-base focus:border-secondary focus:outline-0" />;
}
