import{
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table"
import { cn, getSubjectColor } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
interface CompanionListProps{
    title:string;
    companions?:Companion[];
    classNames?:string;
}

const CompanionsList = ({title , companions , classNames}:CompanionListProps) => {
  return (
    <article className={cn('companion-list', classNames)}>
        <h2 className="font-bold text-3xl">Recent sessions</h2>
        <Table>
  <TableCaption>A list of your recent invoices.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead className="text-lg w-2/3">Lessons</TableHead>
      <TableHead className="text-lg">Subject</TableHead>
      <TableHead className="text-lg text-right">Duration</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {companions?.map((companion)=>(
      <TableRow key={companion.id}>
        <TableCell>
            <Link href={`/companions/${companion.id}`}>
            <div className="flex items-center gap-2">
                <div className="size-18 flex items-center justify-center rounded-lg max-md:hidden" style={{backgroundColor:getSubjectColor(companion.subject)}}>
                    <Image 
                    alt="subject"
                    width={35} 
                    height={35} 
                    src={`/icons/${companion.subject}.svg`}
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <p className="font-bold text-2xl">{companion.name}</p>
                    <p className="text-lg-center">{companion.topic}</p>
                </div>
            </div>
            </Link>
        </TableCell>
        <TableCell>
            <div className="subject-badge w-fit max-md:hidden">
                {companion.subject}
            </div>
            <div className="flex items-center justify-center rounded-lg w-fit p-2 md:hidden " style={{backgroundColor:getSubjectColor(companion.subject)}}>
                <Image src={`/icons/${companion.subject}.svg`} width={18} height={18} alt={companion.subject}/>
            </div>
        </TableCell>
        <TableCell>
            <div className="flex items-center gap-2 w-full justify-end">
                <p className="text-2xl">{companion.duration}</p>
                <span className="max-md:hidden">mins</span>
                <Image src="/icons/clock.svg" alt="clock" width={14} height={14} className="md:hidden"/>
            </div>
        </TableCell>
        
      </TableRow>  
    ))}
  </TableBody>
</Table>
    </article>
  )
}

export default CompanionsList