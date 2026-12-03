import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { GanttComponent, TaskFieldsModel, DayMarkers, Inject, Selection, Toolbar, Edit, Resize, ColumnsDirective, ColumnDirective, RowDD, EditSettingsModel, LabelSettingsModel, ResourceFieldsModel, SplitterSettingsModel, ToolbarItem, TaskType } from '@syncfusion/ej2-react-gantt';
import { multiTaskbarData, resources } from '../data';
import { SampleBase } from './sample-base';
import { SwitchComponent } from '@syncfusion/ej2-react-buttons';


export class ResourceMultiTaskbar extends SampleBase<{}, {}> {
    public taskFields: TaskFieldsModel = {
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
    public taskType: TaskType = 'FixedWork';
    public ganttInstance: GanttComponent;
    public resourceFields: ResourceFieldsModel = {
        id: 'resourceId',
        name: 'resourceName',
        unit: 'resourceUnit',
        group: 'resourceGroup'
    };
    public editSettings: EditSettingsModel = {
        allowAdding: true,
        allowEditing: true,
        allowDeleting: true,
        allowTaskbarEditing: true,
        showDeleteConfirmDialog: true
    };
    public toolbar: ToolbarItem[] = ['Add', 'Edit', 'Update', 'Delete', 'Cancel', 'ExpandAll', 'CollapseAll'];
    public splitterSettings: SplitterSettingsModel = {
        columnIndex: 2
    };
    public dragDropChange(args: any): any {
        if (args.checked) {
            this.ganttInstance.allowTaskbarDragAndDrop = true;
        } else {
            this.ganttInstance.allowTaskbarDragAndDrop = false;
        }
    }
    public overlapChange(args: any): any {
        if (args.checked) {
            this.ganttInstance.allowTaskbarOverlap = true;
        } else {
            this.ganttInstance.allowTaskbarOverlap = false;
        }
    }
    public projectStartDate: Date = new Date('03/26/2025');
    public projectEndDate: Date = new Date('05/30/2025');
    public labelSettings: LabelSettingsModel = {
        taskLabel: 'TaskName'
    };
    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <div className='col-lg-12'>
                        <div style={{ display: 'flex' }}>
                            <div style={{ display: 'flex' }}>
                                <label htmlFor="checked" id="ResourceMultiTaskbarallow" style={{ fontSize: '15px', margin: '0px 5px 0px 0px' }}> Allow Taskbar Drag And Drop </label>
                                <div>
                                    <SwitchComponent id="checked" change={this.dragDropChange.bind(this)}></SwitchComponent>
                                </div>
                            </div>
                            <div style={{ display: 'flex' }}>
                                <label htmlFor="unchecked" id="ResourceMultiTaskbarallow" style={{ fontSize: '15px', margin: '0px 5px 0px 5px' }}> Allow Taskbar Overlap </label>
                                <div>
                                    <SwitchComponent id="unchecked" checked={true} change={this.overlapChange.bind(this)}></SwitchComponent>
                                </div>
                            </div>
                        </div>
                        <div>
                            <GanttComponent id='ResourceMultiTaskbar' ref={gantt => this.ganttInstance = gantt} dataSource={multiTaskbarData} treeColumnIndex={1} viewType='ResourceView' enableMultiTaskbar={true}
                                allowSelection={true} allowResizing={true} highlightWeekends={true} toolbar={this.toolbar} editSettings={this.editSettings}
                                projectStartDate={this.projectStartDate} projectEndDate={this.projectEndDate} resourceFields={this.resourceFields}
                                taskFields={this.taskFields} taskType={this.taskType} labelSettings={this.labelSettings} splitterSettings={this.splitterSettings}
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
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<ResourceMultiTaskbar />);