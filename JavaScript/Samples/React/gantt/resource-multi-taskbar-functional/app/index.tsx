import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { GanttComponent, TaskFieldsModel, DayMarkers, Inject, Selection, Toolbar, Edit, Resize, ColumnsDirective, ColumnDirective, RowDD, EditSettingsModel, LabelSettingsModel, ResourceFieldsModel, SplitterSettingsModel, ToolbarItem, TaskType } from '@syncfusion/ej2-react-gantt';
import { multiTaskbarData, resources } from '../data';
import { updateSampleSection } from './sample-base';
import { SwitchComponent } from '@syncfusion/ej2-react-buttons';


const ResourceMultiTaskbar = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    const taskFields: TaskFieldsModel = {
        id: 'TaskID',
        name: 'TaskName',
        startDate: 'StartDate',
        endDate: 'EndDate',
        duration: 'Duration',
        progress: 'Progress',
        dependency: 'Predecessor',
        resourceInfo: 'resources',
        work: 'work',
        expandState: 'isExpand',
        child: 'subtasks'
    };
    const taskType: TaskType = 'FixedWork';
    let ganttInstance = useRef<GanttComponent>(null);
    const dragDropChange = (args): any => {
        if (args.checked) {
            ganttInstance.current.allowTaskbarDragAndDrop = true;
        } else {
            ganttInstance.current.allowTaskbarDragAndDrop = false;
        }
    }
    const overlapChange = (args): any => {
        if (args.checked) {
            ganttInstance.current.allowTaskbarOverlap = true;
        } else {
            ganttInstance.current.allowTaskbarOverlap = false;
        }
    }
    const resourceFields: ResourceFieldsModel = {
        id: 'resourceId',
        name: 'resourceName',
        unit: 'resourceUnit',
        group: 'resourceGroup'
    };
    const editSettings: EditSettingsModel = {
        allowAdding: true,
        allowEditing: true,
        allowDeleting: true,
        allowTaskbarEditing: true,
        showDeleteConfirmDialog: true
    };
    const toolbar: ToolbarItem[] = ['Add', 'Edit', 'Update', 'Delete', 'Cancel', 'ExpandAll', 'CollapseAll'];
    const splitterSettings: SplitterSettingsModel = {
        columnIndex: 2
    };
    const projectStartDate: Date = new Date('03/26/2025');
    const projectEndDate: Date = new Date('05/30/2025');
    const labelSettings: LabelSettingsModel = {
        taskLabel: 'TaskName'
    };
    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div className='col-lg-12'>
                    <div style={{ display: 'flex' }}>
                        <div style={{ display: 'flex' }}>
                            <label htmlFor="checked" id="ResourceMultiTaskbarallow" style={{ fontSize: '15px', margin: '0px 5px 0px 0px' }}> Allow Taskbar Drag And Drop </label>
                            <div>
                                <SwitchComponent id="checked" change={dragDropChange.bind(this)}></SwitchComponent>
                            </div>
                        </div>
                        <div style={{ display: 'flex' }}>
                            <label htmlFor="unchecked" id="ResourceMultiTaskbarallow" style={{ fontSize: '15px', margin: '0px 5px 0px 5px' }}> Allow Taskbar Overlap </label>
                            <div>
                                <SwitchComponent id="unchecked" checked={true} change={overlapChange.bind(this)}></SwitchComponent>
                            </div>
                        </div>
                    </div>
                    <div>
                        <GanttComponent id='ResourceMultiTaskbar' ref={ganttInstance} dataSource={multiTaskbarData} treeColumnIndex={1} viewType='ResourceView' enableMultiTaskbar={true}
                            allowSelection={true} allowResizing={true} highlightWeekends={true} toolbar={toolbar} editSettings={editSettings}
                            projectStartDate={projectStartDate} projectEndDate={projectEndDate} resourceFields={resourceFields}
                            taskFields={taskFields} taskType={taskType} labelSettings={labelSettings} splitterSettings={splitterSettings}
                            height='650px' taskbarHeight={25} rowHeight={46} resources={resources} showOverAllocation={true}>
                            <ColumnsDirective>
                                <ColumnDirective field='TaskID' visible={false} ></ColumnDirective>
                                <ColumnDirective field='TaskName' headerText='Name' width='250'></ColumnDirective>
                                <ColumnDirective field='work' headerText='Work'></ColumnDirective>
                                <ColumnDirective field='Progress'></ColumnDirective>
                                <ColumnDirective field='resourceGroup' headerText='Group'></ColumnDirective>
                                <ColumnDirective field='StartDate'></ColumnDirective>
                                <ColumnDirective field='Duration'></ColumnDirective>
                            </ColumnsDirective>
                            <Inject services={[Selection, DayMarkers, Toolbar, Edit, Resize, RowDD]} />
                        </GanttComponent>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default ResourceMultiTaskbar;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<ResourceMultiTaskbar />);