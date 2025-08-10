import React from "react";
import { statusTheme } from "../common/theme/Theme";
import { type Column, ITable } from "../common/itable/ITable.tsx";
import type { User } from "../common/models/User.tsx";
import { userList } from "../data/SampleUserList.tsx";
import { SideBar } from "./SideBar.tsx";

export const Dashboard: React.FC = () => {
  const t = statusTheme.dashboard;
  const columns: Column<User>[] = [
    { key: "id", label: "User Id" },
    { key: "email", label: "Email" },
    { key: "status", label: "Status", filterType: "dropdown" },
    {
      key: "details",
      label: "Details",
      render: (_, row) => <span style={{ color: "red" }}>{JSON.stringify(row)}</span>,
      getValue: (_, row) => JSON.stringify(row),
    },
  ];

  return (
    <div className={`min-h-screen flex bg-gradient-to-br ${t.bgLight} p-4`}>
      <SideBar />
      <div className="flex-1 flex flex-col items-center justify-start px-8">
        <ITable
          shortTitle={"UM"}
          title={"User Management"}
          subtitle={"Manage your users and their details"}
          columns={columns}
          rows={userList}
          collapsible
          rowCollapsible
          columnSelectable
          filterable
        />
      </div>
    </div>
  );
};
