import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from "react";
import { extend } from '@syncfusion/ej2-base';
import { KanbanComponent, ColumnsDirective, ColumnDirective } from "@syncfusion/ej2-react-kanban";
import { SampleBase } from './sample-base';
import * as dataSource from './datasource.json';


/**
 * Kanban Toggle Columns sample
 */
export class ToggleColumns extends SampleBase<{}, {}> {
    private data: Object[] = extend([], (dataSource as { [key: string]: Object }).kanbanData, null, true) as Object[];

    public render(): JSX.Element {
        return (
            <div className='kanban-control-section'>
                <div className='col-lg-12 control-section'>
                    <div className='control-wrapper'>
                        <KanbanComponent id="kanban" keyField="Status" dataSource={this.data}
                            cardSettings={{ contentField: "Summary", headerField: "Id" }}>
                            <ColumnsDirective>
                                <ColumnDirective headerText="To Do" keyField="Open" allowToggle={true} />
                                <ColumnDirective headerText="In Progress" keyField="InProgress" allowToggle={true} />
                                <ColumnDirective headerText="Testing" keyField="Testing" allowToggle={true} isExpanded={false} />
                                <ColumnDirective headerText="Done" keyField="Close" allowToggle={true} />
                            </ColumnsDirective>
                        </KanbanComponent>
                    </div>
                </div>
           </div>
        );
    }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<ToggleColumns />);