namespace BlazorDemos
{
    internal partial class SampleConfig
    {
        internal SampleConfig()
        {
#if SERVER
#endif
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "Gantt Chart",
                Category = "Gantt",
                Directory = "GanttChart/GanttChart",
                Samples = GanttChart,
                Type = SampleType.Updated,
                ControllerName = "GanttChart",
                DemoPath = "gantt-chart/overview",
            });
#if SERVER
#endif
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "Kanban",
                Category = "Kanban",
                Directory = "Kanban/Kanban",
                Samples = Kanban,
                ControllerName = "Kanban",
#if SERVER
                Type = SampleType.None,
#endif
                DemoPath = "kanban/overview"
            });
        }
    }
}

