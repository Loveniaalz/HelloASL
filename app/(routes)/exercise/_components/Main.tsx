'use client'
import { getQuizOneStatus } from '../../../actions/quizOneAction'
import { getQuizTwoStatus } from '../../../actions/quizTwoAction'
import { getQuizThreeStatus } from '../../../actions/quizThreeAction'
import { getQuizFourStatus } from '../../../actions/quizFourAction'
import { getQuizFiveStatus } from '../../../actions/quizFiveAction'
import React, { useEffect, useState, useTransition  } from 'react'
import { resetQuizProgress } from '../../../actions/resetQuizProgress'


type QuizStatus = 0 | 1 | 2
export default function QuizStatusTable() {

    const [quizStatuses, setQuizStatuses] = useState<QuizStatus[]>([0, 0, 0, 0, 0])
    const [isPending, startTransition] = useTransition()

    const fetchQuizStatuses = async () => {
        const [status1, status2, status3, status4, status5] = await Promise.all([
            getQuizOneStatus(),
            getQuizTwoStatus(),
            getQuizThreeStatus(),
            getQuizFourStatus(),
            getQuizFiveStatus()
        ])
        setQuizStatuses([status1, status2, status3, status4, status5])
    }

    useEffect(() => {
        fetchQuizStatuses()
    }, [])

    const getQuizResult = (status: QuizStatus) => {
        switch (status) {
            case 0:
                return { text: "Not Played", color: "text-black" };
            case 1:
                return { text: "Failed", color: "text-red-600" };
            case 2:
                return { text: "Completed", color: "text-green-600" };
            default:
                return { text: "Not Played", color: "text-black" };
        }
    };

    const handleReset = () => {
        startTransition(async () => {
            await resetQuizProgress()
            await fetchQuizStatuses()
        })
    }

  return (
    <div className='flex flex-col items-center justify-center pt-12 w-full max-w-4xl mx-auto'>
            <div className="overflow-x-auto w-full rounded-lg border border-gray-200">
                <table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm">
                    <thead className="divide-y divide-gray-200">
                        <tr>
                            <th className="whitespace-nowrap px-4 py-2 font-medium text-gray-900">Quizes List</th>
                            <th className="whitespace-nowrap px-4 py-2 font-medium text-gray-900">Status</th>
                            <th className="whitespace-nowrap px-4 py-2"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {quizStatuses.map((status, index) => (
                            <tr key={index}>
                                <td className="whitespace-nowrap px-4 py-2 font-medium text-gray-900">Quiz {index + 1}</td>
                                <td className={`whitespace-nowrap px-4 py-2 text-center ${getQuizResult(status).color}`}>
                                    {getQuizResult(status).text}
                                </td>
                                <td className="whitespace-nowrap px-4 py-2 text-right">
                                    <a
                                        href={`exercise/${index + 1}`}
                                        className="inline-block rounded bg-black/70 px-4 py-2 text-xs font-medium text-white hover:bg-black/90"
                                    >
                                        Play
                                    </a>
                                </td>
                            </tr>
                        ))}
                    </tbody>            
                </table>
            </div>
            <button
                onClick={handleReset}
                disabled={isPending}
                className="mt-6 inline-block rounded bg-black/80 px-6 py-3 text-sm font-medium text-white hover:bg-red-700 disabled:bg-red-300 transition-colors duration-200"
            >
                {isPending ? 'Processing...' : 'Reset All Progress'}
            </button>
        </div>
  )
}
