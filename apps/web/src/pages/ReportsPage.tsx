import { useMemo } from "react";
import { reportStats } from "../utils/reportStats";
import { getLocalToday } from "../utils/date";
import { ReportSummary } from "../components/ReportSummary";
import { StatusPieChart } from "../components/StatusPieChart";
import { PriorityBarChart } from "../components/PriorityBarChart";
import { useTasks } from "../hooks/useTasks";

export function ReportsPage() {
    const {data,isLoading,isError,error} = useTasks();

    const stats = useMemo(() => {
        if(!data || data.length === 0){
            return null;
        }
        return reportStats(data,getLocalToday());
    },[data])

    if(isLoading){
        return(
            <section className="reports-page" aria-busy="true">
                <header className="reports-header">
                    <h1 className="reports-title">Raporlar</h1>
                </header>
                <p className="reports-state">Rapor verileri yükleniyor...</p>
            </section>
        );
    }

    if(isError){
        return(
            <section className="reports-page" role="alert">
                <header className="reports-header">
                    <h1 className="reports-title">Raporlar</h1>
                </header>
                <p className="reports-state reports-state--error">
                    {error instanceof Error ? error.message : "Rapor verileri alınamadı."}
                </p>
            </section>
        );
    }

    if(!stats || stats.total === 0){
        return ( 
            <section className="reports-page">
                <header className="reports-header">
                    <h1 className="reports-title">Raporlar</h1>
                </header>
                <p className="reports-state">Henüz raporlanacak görev yok</p>
            </section>
        )
    }
    return(        
        <section className="reports-page">
            <header className="reports-header">
                <h1 className="reports-title">Raporlar</h1>
            </header>

            <ReportSummary stats={stats} />

            <div className="reports-charts">
                <StatusPieChart slices={stats.slices} />
                <PriorityBarChart byPriority={stats.byPriority} />
            </div>
        </section>
    )
}