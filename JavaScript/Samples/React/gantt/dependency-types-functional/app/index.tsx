import { createRoot } from 'react-dom/client';
﻿import * as React from 'react';
import { useEffect, useState } from 'react';
import { GanttComponent, TaskFieldsModel, Inject, Selection, Toolbar, Edit, ColumnsDirective, ColumnDirective, EditSettingsModel, LabelSettingsModel, SplitterSettingsModel, ToolbarItem, DependencyType } from '@syncfusion/ej2-react-gantt';
import { MultiSelectComponent, CheckBoxSelection } from '@syncfusion/ej2-react-dropdowns';
import { dependencyData } from '../data';
import { updateSampleSection } from './sample-base';

const DependencyTypes = () => {
  useEffect(() => {
    updateSampleSection();
  }, []);

  const taskFields: TaskFieldsModel = {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    endDate: 'EndDate',
    duration: 'Duration',
    progress: 'Progress',
    dependency: 'Predecessor',
    parentID: 'ParentID',
  };

  const dependencyTypeData: { text: string; value: string }[] = [
    { text: 'Finish to Start (FS)', value: 'FS' },
    { text: 'Start to Start (SS)', value: 'SS' },
    { text: 'Finish to Finish (FF)', value: 'FF' },
    { text: 'Start to Finish (SF)', value: 'SF' },
  ];

  const [dependencyType, setDependencyType] = useState<string[]>(['FS', 'SS', 'FF', 'SF']);

  const allowedDependencyTypes: DependencyType[] = dependencyType as DependencyType[];

  const onDependencyTypeChange = (args: any) => {
    setDependencyType(args.value as string[]);
  };

  const labelSettings: LabelSettingsModel = {
    leftLabel: 'TaskName',
  };

  const splitterSettings: SplitterSettingsModel = {
    columnIndex: 3,
  };

  const editSettings: EditSettingsModel = {
    allowAdding: true,
    allowEditing: true,
    allowDeleting: true,
    allowTaskbarEditing: true,
    showDeleteConfirmDialog: true,
  };

  const toolbar: ToolbarItem[] = ['Add', 'Edit', 'Update', 'Delete', 'Cancel', 'ExpandAll', 'CollapseAll'];
  const projectStartDate: Date = new Date('01/01/2026');

  return (
    <div className='control-pane'>
      <div className='control-section'>
        <div className='property-panel' style={{ marginBottom: '12px' }}>
          
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <label style={{ margin: 0 }}>Allowed Dependency Types:</label>
              <MultiSelectComponent
                id='allowedDependencyType'
                dataSource={dependencyTypeData}
                fields={{ text: 'text', value: 'value' }}
                value={dependencyType}
                mode='CheckBox'
                change={onDependencyTypeChange}
                popupHeight='220px'
                showDropDownIcon={true}
                showClearButton={false}
                width='240px'
              >
                <Inject services={[CheckBoxSelection]} />
              </MultiSelectComponent>
            </div>
        
        </div>
        <GanttComponent
          id='DependencyTypes'
          dataSource={dependencyData}
          taskFields={taskFields}
          allowSelection={true}
          highlightWeekends={true}
          toolbar={toolbar}
          editSettings={editSettings}
          splitterSettings={splitterSettings}
          height='650px'
          taskbarHeight={25}
          rowHeight={46}
          treeColumnIndex={1}
          labelSettings={labelSettings}
          projectStartDate={projectStartDate}
          gridLines='Both'
          allowedDependencyTypes={allowedDependencyTypes}
        >
          <ColumnsDirective>
            <ColumnDirective field='TaskID' visible={false} />
            <ColumnDirective field='TaskName' headerText='Task Name' width='200' />
            <ColumnDirective field='Predecessor' headerText='Dependency' width='140' />
            <ColumnDirective field='StartDate' headerText='Start Date' width='130' />
            <ColumnDirective field='Duration' headerText='Duration' width='110' />
            <ColumnDirective field='Progress' headerText='Progress' width='100' />
          </ColumnsDirective>
          <Inject services={[Edit, Selection, Toolbar]} />
        </GanttComponent>
      </div>


    </div>
  );
};

export default DependencyTypes;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<DependencyTypes />);