import Popularproduct from "../components/Popularproduct"
import ThefirstPart from "../components/ThefirstPart"
import TheNextpart from "../components/TheNextpart"


function MainPage() {
  return (
    <div className="py-4 flex flex-col gap-6">
       <ThefirstPart/>
       <TheNextpart/>
       <Popularproduct/>
    </div>
  )
}

export default  MainPage