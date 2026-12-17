/*
   COMPONENT: InfoCard
   Displays a title and an action with an explicit input contract.
*/

import QtQuick
import QtQuick.Controls
import QtQuick.Layouts


Frame {

   id: root
   required property string title

   signal activated()

   ColumnLayout {

      anchors.fill: parent
      spacing: 8

      Label {
         Layout.fillWidth: true
         text: root.title
         wrapMode: Text.Wrap
      }

      Button {
         text: qsTr("Open")
         onClicked: root.activated()
      }

   }

}
