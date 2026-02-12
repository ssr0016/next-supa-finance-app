import { ConfigProvider } from "antd"
function AntDesignTheme({ children }: { children: React.ReactNode }) {
  const primaryColor = "#533460"
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: primaryColor,
          controlOutline: "none",
          borderRadius: 2
        },
        components: {
          Button: {
            controlHeight: 45
          },
          Input: {
            controlHeight: 45
          }
        }
      }}
    >
      {children}
    </ConfigProvider>
  )
}

export default AntDesignTheme