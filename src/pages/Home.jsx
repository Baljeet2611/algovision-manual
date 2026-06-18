import Button from "../components/ui/Button"
import Card from "../components/ui/Card"
import Badge from '../components/ui/Badge.jsx'
import Explore from "./Explore.jsx"
import { useNavigate } from "react-router-dom"

export default function Home(){
    const navigate =useNavigate();

    return(
            <main className="min-h-screen bg-background text-text-primary">


        <div className="max-w-5xl mx-auto px-md py-xl">

            <Card>
                <Badge variant="secondary" className="mb-md">
  Interactive Learning
</Badge>
                <h1 className="text-headline-lg">AlgoVision</h1>
            <p className="text-body-lg text-text-body mt-sm">
                Understanding algorithm by Watching them Work
            </p>
            <div className="flex gap-sm mt-lg">
                <Button onClick={()=> navigate('/visualizer/bubble-sort')}>Start visualizing</Button>
                <Button variant="secondary" onClick={() => navigate('/algorithms')}>Explore Algorithms</Button>
            </div>
            
            </Card>


        </div>
    </main>

    )

}