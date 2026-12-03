import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import { GanttComponent, Inject, Selection, ColumnsDirective, ColumnDirective, VirtualScroll } from '@syncfusion/ej2-react-gantt';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { generateVirtualData } from '../data';
import { updateSampleSection } from './sample-base';

const RenderOptimization = () => {
    useEffect(() => {
        updateSampleSection();
    }, []);

    const recordCount = useRef<number>(5000);
    const [count, setCount] = useState<number>(recordCount.current);
    const dropdownData = [
        { Text: '5,000 Rows', Value: '5000' },
        { Text: '10,000 Rows', Value: '10000' },
    ];
    const dropdownFields = { text: 'Text', value: 'Value' };
    const [loadTime, setLoadTime] = useState('');
    const [startLoadTime, setStartLoadTime] = useState<Date | null>(new Date());
    const shouldCalculateLoadTime = useRef(true);

    const virtualData = generateVirtualData(Number(count));

    const taskFields = {
        id: 'TaskID',
        name: 'TaskName',
        startDate: 'StartDate',
        endDate: 'EndDate',
        duration: 'Duration',
        progress: 'Progress',
        parentID: 'parentID',
        dependency: 'Predecessor',
    } as any;

    const splitterSettings = { columnIndex: 2 } as any;
    const labelSettings = { taskLabel: 'Progress' } as any;
    const projectStartDate = new Date('03/29/2026');
    const projectEndDate = new Date('09/20/2026');

    const loadGanttData = () => {
        setStartLoadTime(new Date());
        shouldCalculateLoadTime.current = true;
    };

    const onDropdownChange = (e: any) => {
        setCount(e.value);
        loadGanttData();
    };

    const onDataBound = () => {
        if (shouldCalculateLoadTime.current && startLoadTime) {
            shouldCalculateLoadTime.current = false;
            const endLoadTime = new Date();
            const diff = endLoadTime.getTime() - (startLoadTime as Date).getTime();
            setLoadTime((diff / 1000).toFixed(2));
        }
    };

    return (
        <div className="control-pane">
            <div className='control-section'>
                <div style={{ display: 'flex' }}>
                    <div style={{ width: '130px', paddingBottom: '10px' }}>
                        <DropDownListComponent dataSource={dropdownData} fields={dropdownFields} value={recordCount} change={onDropdownChange} placeholder="5,000 Rows" />
                    </div>
                    <span style={{ paddingLeft: '20px', fontSize: '15px', marginTop: '5px' }}>
                        <b>Data initial load time:</b> {loadTime} sec
                    </span>
                </div>

                <GanttComponent
                    id="RenderOptimization"
                    dataSource={virtualData}
                    enablePredecessorValidation={false}
                    autoCalculateDateScheduling={false}
                    treeColumnIndex={1}
                    dataBound={onDataBound}
                    labelSettings={labelSettings}
                    allowSelection={true}
                    highlightWeekends={true}
                    enableVirtualization={true}
                    taskFields={taskFields}
                    splitterSettings={splitterSettings}
                    height="650px"
                    width="100%"
                    taskbarHeight={25}
                    rowHeight={46}
                    projectStartDate={projectStartDate}
                    projectEndDate={projectEndDate}
                >
                    <ColumnsDirective>
                        <ColumnDirective field="TaskID" />
                        <ColumnDirective field="TaskName" headerText="Task Name" width={300} />
                        <ColumnDirective field="StartDate" />
                        <ColumnDirective field="Duration" />
                        <ColumnDirective field="Progress" />
                    </ColumnsDirective>
                    <Inject services={[Selection, VirtualScroll]} />
                </GanttComponent>
            </div>

        </div>
    );
};

export default RenderOptimization;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<RenderOptimization />);