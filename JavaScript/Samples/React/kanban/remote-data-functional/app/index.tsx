import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from "react";
import { useEffect } from 'react';
import { KanbanComponent, ColumnsDirective, ColumnDirective, DialogEventArgs } from "@syncfusion/ej2-react-kanban";
import { updateSampleSection } from './sample-base';
import { DataManager } from '@syncfusion/ej2-data';
/**
 * Kanban Remote Data sample
 */
const RemoteData = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    let dataManger: DataManager = new DataManager({
        url: "https://services.syncfusion.com/react/production/api/Kanban",
        crossDomain: true,
    });
    const dialogOpen = (args: DialogEventArgs): void => {
        args.cancel = true;
    };
    return (
        <div className="kanban-control-section">
            <div className="col-lg-12 control-section">
                <div className="control-wrapper">
                    <KanbanComponent
                        id="kanban"
                        keyField="Status"
                        dataSource={dataManger}
                        cardSettings={{ contentField: "Summary", headerField: "Id" }}
                        allowDragAndDrop={false}
                        dialogOpen={dialogOpen.bind(this)}
                    >
                        <ColumnsDirective>
                            <ColumnDirective headerText="To Do" keyField="Open" />
                            <ColumnDirective headerText="In Progress" keyField="InProgress" />
                            <ColumnDirective headerText="Testing" keyField="Testing" />
                            <ColumnDirective headerText="Done" keyField="Close" />
                        </ColumnsDirective>
                    </KanbanComponent>
                </div>
            </div>
        </div>
    );
}
export default RemoteData;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<RemoteData />);