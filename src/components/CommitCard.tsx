import { Check, Clipboard } from "lucide-react"
import { useState } from "react"

interface CommitCardProps {
    title: string
    description: string
    index: number
}
export function CommitCard({title, description, index}: CommitCardProps) {
    const [copiedIndex, setCopiedIndex] = useState<number | null>(null)
    
    
    const copyToClipboard = (commit: {title: string, description: string}, index: number) => {        
        navigator.clipboard.writeText(`${commit.title}\n${commit.description}`)
        setCopiedIndex(index)
        setTimeout(() => {
            setCopiedIndex(null)
        }, 3000);
    }
    
    return(
        <article className='w-1/3 overflow-y-scroll no-scrollbar min-h-45 rounded-sm dark:bg-surface-dark/50 bg-surface/50 px-4 py-1.5 text-left text-balance font-mono relative' key={title}>
            <button 
            onClick={() => copyToClipboard({title, description}, index)} 
            className='border-secondary/25 hover:bg-secondary/10 px-1 p-1.5 rounded-sm cursor-pointer transition-all duration-100 ease-out absolute right-2 top-2 hover:scale-110'>
                {copiedIndex === index ? <Check className="text-secondary" size={18}/> : <Clipboard className="text-secondary" size={18} />}
            </button>
            <h4 className='mb-3 w-[calc(100%_-_24px)] text-base font-semibold'>{title}</h4>
            <p className='text-sm'>{description}</p>
        </article>
    )
}