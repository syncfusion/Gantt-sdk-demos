import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from "react";
import { useEffect } from 'react';
import { extend } from '@syncfusion/ej2-base';
import { KanbanComponent, ColumnsDirective, ColumnDirective } from "@syncfusion/ej2-react-kanban";
import { updateSampleSection } from './sample-base';
import * as dataSource from './datasource.json';
/**
 * Kanban Toggle Columns sample
 */
const ToggleColumns = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    let data: Object[] = extend(
        [],
        (dataSource as { [key: string]: Object }).kanbanData,
        null,
        true
    ) as Object[];
    return (
        <div className="kanban-control-section">
            <div className="col-lg-12 control-section">
                <div className="control-wrapper">
                    <KanbanComponent
                        id="kanban"
                        keyField="Status"
                        dataSource={data}
                        cardSettings={{ contentField: "Summary", headerField: "Id" }}
                    >
                        <ColumnsDirective>
                            <ColumnDirective
                                headerText="To Do"
                                keyField="Open"
                                allowToggle={true}
                            />
                            <ColumnDirective
                                headerText="In Progress"
                                keyField="InProgress"
                                allowToggle={true}
                            />
                            <ColumnDirective
                                headerText="Testing"
                                keyField="Testing"
                                allowToggle={true}
                                isExpanded={false}
                            />
                            <ColumnDirective
                                headerText="Done"
                                keyField="Close"
                                allowToggle={true}
                            />
                        </ColumnsDirective>
                    </KanbanComponent>
                </div>
            </div>
        </div>
    );
}
export default ToggleColumns;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<ToggleColumns />);