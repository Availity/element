import{j as t}from"./iframe-B384aPez.js";import{C as e}from"./Autocomplete-3CdJSnNM.js";import{B as i}from"./index-BSgWfHIy.js";import{P as s}from"./index-DsWoNNdi.js";import{T as a}from"./index-Ckw05yKP.js";import{G as l}from"./index-DzxUvaL6.js";import{b as n,a as d}from"./Types-KT_38BI3.js";import{u,F as c}from"./index.esm-CqoD5vFo.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Cqmg8sCO.js";import"./index-Drhk0M_a.js";import"./index-NQcJqDu6.js";import"./index-MVgG_W0q.js";import"./index-eIAed0hV.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-BNDI0jxQ.js";import"./memoTheme-CcMT2Bsm.js";import"./styled-BJ9zdqdj.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-LI1C2qyQ.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-DSKynERT.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Select-ClbUQzd-.js";import"./SelectFocusSourceContext-CoP4xxWT.js";import"./useSlot-Byh22vPl.js";import"./mergeSlotProps-DrlQcDyE.js";import"./useForkRef-DyLv1rkU.js";import"./useSlotProps-CTuL-zkT.js";import"./Popover-B1VrT_Y6.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./Portal-DPDutv59.js";import"./useTheme-ww1U2TY_.js";import"./utils-CYWGzmHR.js";import"./TransitionGroupContext-Byup8raJ.js";import"./useTimeout-CtiSBrQy.js";import"./getReactElementRef-CYknutzo.js";import"./mergeSlotProps-DMUcmqIT.js";import"./debounce-Be36O1Ab.js";import"./Modal-Ch8SZg7K.js";import"./useEventCallback-BADunhPx.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-Dar7RSE6.js";import"./Fade-BU0hCqrn.js";import"./Paper-BkjVUc9U.js";import"./List-06DRYawv.js";import"./utils-DoM3o7-Q.js";import"./useControlled-BI7nF9xB.js";import"./createSvgIcon-j9GN7y5f.js";import"./OutlinedInput-BWn67iEV.js";import"./FormHelperText-BwbuBPed.js";import"./FormControlLabel-DE4bWPPB.js";import"./Typography-DtKovb68.js";import"./Switch-pwgdLWSq.js";import"./SwitchBase-BemqEY2S.js";import"./ButtonBase-DgeXloZi.js";import"./isFocusVisible-B8k4qzLc.js";import"./Radio-1jy8e7Nh.js";import"./RadioGroup-DCZofUsT.js";import"./FormGroup-CpGh1Ijl.js";import"./Stack-CF1xKPh8.js";import"./styled-CMtRWN-Q.js";import"./Box-Bbz5TbDq.js";import"./Divider-BmYk4NJ3.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-GAuHSMv_.js";import"./FormControl-g0tqDzAs.js";import"./isMuiElement-DqgVtJFE.js";import"./Grid-CL3Td84G.js";import"./useInfiniteQuery-DMgo9oOD.js";import"./suspense-CzEckiku.js";import"./useBaseQuery-Bqx11eej.js";import"./index-Bum0lGnL.js";import"./index-CIf0fwmd.js";import"./___vite-browser-external_commonjs-proxy-nfWvPirE.js";import"./index-CY8VLdQ2.js";import"./Autocomplete-BOH85Zko.js";import"./Close-Bfdu64sD.js";import"./usePreviousProps-CgEu9ODc.js";import"./Tooltip-BpIyHHMH.js";import"./Chip-BLiYheXv.js";import"./IconButton-Dckbvkm0.js";import"./CircularProgress-BrPoROwM.js";import"./ListSubheader-Bx2cvubY.js";import"./Button-DCvkBzCO.js";import"./Container-ChE1aILn.js";const Yt={title:"Form Components/Controlled Form/Autocomplete/ControlledAutocomplete",component:e,tags:["autodocs"],argTypes:{...d,...n}},r={render:m=>{const o=u();return t.jsx(c,{...o,children:t.jsxs("form",{onSubmit:o.handleSubmit(p=>p),children:[t.jsx(e,{...m}),t.jsxs(l,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[t.jsx(i,{disabled:!o?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>o.reset()}),t.jsx(i,{type:"submit",disabled:o?.formState?.isSubmitSuccessful,children:"Submit"})]}),o?.formState?.isSubmitSuccessful?t.jsxs(s,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[t.jsx(a,{variant:"h2",children:"Submitted Values"}),t.jsx("pre",{"data-testid":"result",children:JSON.stringify(o.getValues(),null,2)})]}):null]})})},args:{name:"controlledAutocomplete",options:["Option 1","Option 2"],rules:{required:"This is required."},FieldProps:{label:"Autocomplete Label"}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: args => {
    const methods = useForm();
    return <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(data => data)}>
          <ControlledAutocomplete {...args} />
          <Grid container direction="row" justifyContent="space-between" marginTop={1}>
            <Button disabled={!methods?.formState?.isSubmitSuccessful} children="Reset" color="secondary" onClick={() => methods.reset()} />
            <Button type="submit" disabled={methods?.formState?.isSubmitSuccessful} children="Submit" />
          </Grid>
          {methods?.formState?.isSubmitSuccessful ? <Paper sx={{
          padding: '1.5rem',
          marginTop: '1.5rem'
        }}>
              <Typography variant="h2">Submitted Values</Typography>
              <pre data-testid="result">{JSON.stringify(methods.getValues(), null, 2)}</pre>
            </Paper> : null}
        </form>
      </FormProvider>;
  },
  args: {
    name: 'controlledAutocomplete',
    options: ['Option 1', 'Option 2'],
    rules: {
      required: 'This is required.'
    },
    FieldProps: {
      label: 'Autocomplete Label'
    }
  }
}`,...r.parameters?.docs?.source}}};const Zt=["_ControlledAutoComplete"];export{r as _ControlledAutoComplete,Zt as __namedExportsOrder,Yt as default};
