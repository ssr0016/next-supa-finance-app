import { Button, Input } from "antd"
function Homepage() {
  return (
    <div className="p-5 flex flex-col gap-5 w-max">
      <h1 className="font-bold">Homepage</h1>
      <Button type="primary">Primary</Button>
      <Button type="default">Default</Button>
      <Input placeholder="Basic usage" />
    </div>
  )
}

export default Homepage