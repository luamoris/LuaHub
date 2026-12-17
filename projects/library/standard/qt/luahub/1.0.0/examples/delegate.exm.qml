/*
   COMPONENT: DocumentList
   Displays a supplied model without owning its data.
*/

import QtQuick
import QtQuick.Controls


ListView {

   id: root
   required property var documentModel

   clip: true

   model: root.documentModel

   delegate: ItemDelegate {
      required property string title

      width: root.width
      text: title
   }

}
